import { useRef, useState } from "react";
import * as XLSX from "xlsx";
import axiosInstance from "./AxiosInstance";
import { SuccessAlert } from "./handleAlert/SuccessAlert";
import Spinner from "./Loading";
import { useTranslation } from "react-i18next";

const BATCH_SIZE = 100;
const VALID_STATUSES = new Set(["created", "duplicate", "failed"]);

const getSpreadsheetRows = (worksheet) => {
  const rows = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: null,
    blankrows: true,
  });
  if (rows.length === 0) return [];

  const headers = rows[0];
  const firstSheetRow = worksheet["!ref"]
    ? XLSX.utils.decode_range(worksheet["!ref"]).s.r
    : 0;

  return rows.slice(1).flatMap((cells, index) => {
    const hasValues = cells.some((value) =>
      value !== null && value !== undefined && String(value).trim() !== ""
    );
    if (!hasValues) return [];

    const item = {};
    headers.forEach((header, column) => {
      if (header !== null && header !== undefined && header !== "") {
        item[header] = cells[column] ?? null;
      }
    });

    return [{ item, sheetRow: firstSheetRow + index + 2 }];
  });
};

const ImportExcelBulk = ({
  apiPath,
  requiredFields = [],
  transformData,
  onUploadSuccess,
  onProgressChange,
}) => {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation("util");

  const translateFailureMessage = (message, field) => {
    if (field) return t("missing_field", { field });
    if (!message) return t("row_prepare_failed");
    if (message === "Row could not be prepared for import.") {
      return t("row_prepare_failed");
    }
    if (message === "The server returned no result for this row.") {
      return t("row_no_result");
    }
    if (message === "Import outcome could not be confirmed.") {
      return t("outcome_confirm_failed");
    }
    if (message.startsWith("Missing field: ")) {
      return t("missing_field", { field: message.replace("Missing field: ", "") });
    }
    return message;
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    let progress = {
      loading: true,
      completed: 0,
      total: 0,
      created: 0,
      duplicate: 0,
      failed: 0,
      failures: [],
      errorMessage: "",
    };
    onProgressChange?.(progress);

    try {
      const workbook = XLSX.read(await file.arrayBuffer());
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      if (!worksheet) throw new Error(t("no_worksheet"));

      const rows = getSpreadsheetRows(worksheet);
      const results = Array(rows.length).fill(null);
      progress = { ...progress, total: rows.length };
      onProgressChange?.(progress);

      const updateProgress = (completed) => {
        const counts = results.reduce((summary, result) => {
          if (result) summary[result.status] += 1;
          return summary;
        }, { created: 0, duplicate: 0, failed: 0 });

        progress = {
          ...progress,
          completed,
          ...counts,
          failures: results.filter((result) => result?.status === "failed"),
        };
        onProgressChange?.(progress);
      };

      let outcomeUnknown = false;
      let requestAttempted = false;

      for (let start = 0; start < rows.length; start += BATCH_SIZE) {
        const batch = rows.slice(start, start + BATCH_SIZE);
        const requestRows = [];

        batch.forEach((source, batchIndex) => {
          const resultIndex = start + batchIndex;
          try {
            for (const field of requiredFields) {
              if (!source.item[field]) throw new Error(`Missing field: ${field}`);
            }
            requestRows.push({
              source,
              resultIndex,
              car: transformData ? transformData(source.item) : source.item,
            });
          } catch (error) {
            results[resultIndex] = {
              sheetRow: source.sheetRow,
              status: "failed",
              message: translateFailureMessage(error.message),
            };
          }
        });

        if (requestRows.length > 0) {
          requestAttempted = true;
          const applyServerResults = (serverResults, fallbackMessage) => {
            const receivedIndexes = new Set();
            if (Array.isArray(serverResults)) {
              serverResults.forEach((result) => {
                const index = result?.index;
                if (!Number.isInteger(index) || index < 0 ||
                  index >= requestRows.length || receivedIndexes.has(index)) return;

                const requestRow = requestRows[index];
                results[requestRow.resultIndex] = {
                  sheetRow: requestRow.source.sheetRow,
                  status: VALID_STATUSES.has(result.status) ? result.status : "failed",
                  message: typeof result.message === "string" && result.message
                    ? translateFailureMessage(result.message)
                    : translateFailureMessage(fallbackMessage),
                };
                receivedIndexes.add(index);
              });
            }

            requestRows.forEach((requestRow, index) => {
              if (!receivedIndexes.has(index)) {
                results[requestRow.resultIndex] = {
                  sheetRow: requestRow.source.sheetRow,
                  status: "failed",
                  message: translateFailureMessage(fallbackMessage),
                };
              }
            });
          };

          try {
            const response = await axiosInstance.post(apiPath, {
              cars: requestRows.map(({ car }) => car),
            });
            const serverResults = response.data?.data?.results;
            if (!Array.isArray(serverResults)) {
              outcomeUnknown = true;
              applyServerResults(
                null,
                t("server_no_results")
              );
            } else {
              applyServerResults(serverResults, t("row_no_result"));
            }
          } catch (error) {
            const responseData = error.response?.data;
            const serverResults = responseData?.data?.results;
            const statusCode = error.response?.status;
            const detail = responseData?.message || responseData?.error?.message || error.message;
            const message = error.response
              ? t("request_failed", {
                  status: statusCode ? ` (HTTP ${statusCode})` : "",
                  detail: detail || t("outcome_confirm_failed"),
                })
              : t("no_server_response", {
                  detail: detail ? `: ${detail}` : "",
                });
            if (!Array.isArray(serverResults)) outcomeUnknown = true;
            applyServerResults(serverResults, message);
          }
        }

        updateProgress(Math.min(start + batch.length, rows.length));
      }

      results.forEach((result, index) => {
        if (!result) {
          results[index] = {
            sheetRow: rows[index].sheetRow,
            status: "failed",
            message: t("outcome_confirm_failed"),
          };
        }
      });
      updateProgress(rows.length);

      const summary = results.reduce((counts, result) => {
        counts[result.status] += 1;
        return counts;
      }, { created: 0, duplicate: 0, failed: 0 });
      const alertType = summary.failed > 0
        ? "error"
        : summary.duplicate > 0 ? "warning" : "success";
      SuccessAlert(
        t("import_summary", {
          created: summary.created,
          duplicate: summary.duplicate,
          failed: summary.failed,
        }),
        6000,
        alertType
      );

      if (summary.created > 0 || (requestAttempted && outcomeUnknown)) {
        try {
          await onUploadSuccess?.();
        } catch (error) {
          progress = {
            ...progress,
            errorMessage: t("refresh_failed", {
              detail: error.message || t("unexpected_error"),
            }),
          };
          onProgressChange?.(progress);
          SuccessAlert(progress.errorMessage, 6000, "error");
        }
      }
    } catch (error) {
      progress = {
        ...progress,
        errorMessage: t("bulk_import_failed", {
          detail: error.message || t("unexpected_error"),
        }),
      };
      onProgressChange?.(progress);
      SuccessAlert(progress.errorMessage, 6000, "error");
    } finally {
      setLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
      onProgressChange?.({ ...progress, loading: false });
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input
        type="file"
        accept=".xlsx, .xls, .csv"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        className="bg-green-500 hover:bg-green-600 text-white px-5 py-4 rounded text-sm flex items-center justify-center gap-2 cursor-pointer shadow w-full"
        onClick={() => fileInputRef.current?.click()}
        disabled={loading}
      >
        {loading ? (
          <Spinner size="5" color="white" />
        ) : (
          <span className="whitespace-nowrap">{t("import")}</span>
        )}
      </button>
    </div>
  );
};

export default ImportExcelBulk;
