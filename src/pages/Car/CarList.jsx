

import { Edit, Eye, Trash, X } from "lucide-react";
import AddCarFormPopup from "./AddCarForm";
import SelectDate from "../../utils/SelectDate";
import { useState } from "react";
import EditCarFormPopup from "./EditCarForm";
import { DeleteAlert } from "../../utils/handleAlert/DeleteAlert";
import axiosInstance from "../../utils/AxiosInstance";
import APIPath from "../../api/APIPath";
import { useTranslation } from "react-i18next";
import ImportExcel from "../../utils/ImportExel";
import ImportExcelBulk from "../../utils/ImportExcelBulk";
import { useNavigate } from "react-router-dom";
import useServerFilterPagination from "../../utils/useServerFilterPagination";
import ExportExcelPopup from "../../utils/exportExelPopup";
import DownloadButton from "../../utils/DownloadButton";
import { toSafeString } from "../../utils/toSafeString";

const CarList = () => {
  const { t } = useTranslation("car");
  const { t: tUtil } = useTranslation("util");
  const navigate = useNavigate();

  // Popup
  const [showAddCarForm, setShowAddCarForm] = useState(false);
  const [showEditCarForm, setShowEditCarForm] = useState(false);
  const [open, setOpen] = useState(false);
  const [carId, setCarId] = useState(null);
  const [importProgress, setImportProgress] = useState({
    loading: false,
    completed: 0,
    total: 0,
    created: 0,
    duplicate: 0,
    failed: 0,
    failures: [],
    errorMessage: "",
  });

  const closeImportProgress = () => {
    setImportProgress({
      loading: false,
      completed: 0,
      total: 0,
      created: 0,
      duplicate: 0,
      failed: 0,
      failures: [],
      errorMessage: "",
    });
  };

  // ===============================
  // useServerFilterPagination
  // ===============================
  const {
    data: car,
    page,
    totalPage,
    totalCount,
    rangeStart,
    rangeEnd,
    inputPage,
    search,
    limit,
    handleSearch,
    handleDateChange,
    handlePageChange,
    handleInputPageChange,
    fetchData,
    getPageNumbers,
  } = useServerFilterPagination({
    apiCall: ({ page, limit, search, startDate, endDate }) => {
      return axiosInstance.get(APIPath.GET_ALL_CAR, {
        params: {
          page,
          limit,
          search: search || undefined,
          startDate: startDate?.toISOString(),
          endDate: endDate?.toISOString(),
        },
      });
    },
  });

  const handleToDetailCar = (id) => navigate(`/user/car-detail/${id}`);

  const handleDelete = async (id) => {
    const confirmDelete = await DeleteAlert(
      t("delete_confirm"),
      t("delete_success")
    );
    if (confirmDelete) {
      await axiosInstance.delete(APIPath.DELETE_CAR(id));
      fetchData();
    }
  };


  return (
    <div>
      {/* Search + Date + Export or download */}
      <div className="mb-6">
        <div className="flex justify-end items-center">
          <SelectDate
            searchValue={search}
            onSearchChange={handleSearch}
            onDateChange={handleDateChange}
          />
          <DownloadButton open={open} setOpen={setOpen} />
          {open && (
            <ExportExcelPopup
              apiUrl={APIPath.EXPORT_CAR}
              fileName="car-report.xlsx"
              onClose={() => setOpen(false)}
            />
          )}
          <button
            onClick={() => setShowAddCarForm(true)}
            className="bg-blue-600 hover:bg-blue-700 transition-colors px-5 py-3.5 text-white rounded font-medium cursor-pointer text-sm sm:text-base mr-2"
          >
            {t("add")}
          </button>
          <ImportExcelBulk
            apiPath={APIPath.IMPORT_CAR_BULK}
            requiredFields={["FrameNumber"]}
            onProgressChange={setImportProgress}
            transformData={(item) => ({
              userId: null,
              frameNumber: toSafeString(item["FrameNumber"]),
              model: item["Model"] ? toSafeString(item["Model"]) : null,
              plateNumber: toSafeString(item["PlateNumber"]),
              engineNumber: item["EngineNumber"] ? toSafeString(item["EngineNumber"]) : null,
              province: item["Province"] ? toSafeString(item["Province"]) : null,
              color: item["Color"] ? toSafeString(item["Color"]) : null,
            })}
            onUploadSuccess={async () => {
              if (!(await fetchData())) throw new Error();
            }}
          />
        </div>
        {importProgress.total > 0 && (
          <div className="mt-3 w-full" aria-live="polite">
            <div className="mb-1 flex items-center justify-between gap-3">
              <div className="text-xs text-gray-600">
                {tUtil("import_progress", {
                  completed: importProgress.completed,
                  total: importProgress.total,
                })}
                {" · "}{importProgress.created} {tUtil("created")}
                {" · "}{importProgress.duplicate} {tUtil("duplicates")}
                {" · "}{importProgress.failed} {tUtil("failed")}
              </div>
              {!importProgress.loading && (
                <button
                  type="button"
                  onClick={closeImportProgress}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800 cursor-pointer"
                  aria-label={tUtil("close_import_progress")}
                  title={tUtil("close_import_progress")}
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-gray-200"
              role="progressbar"
              aria-label={tUtil("import_progress", {
                completed: importProgress.completed,
                total: importProgress.total,
              })}
              aria-valuemin={0}
              aria-valuemax={importProgress.total}
              aria-valuenow={importProgress.completed}
            >
              <div
                className="h-full rounded-full bg-green-500 transition-all duration-300"
                style={{
                  width: `${Math.min((importProgress.completed / importProgress.total) * 100, 100)}%`,
                }}
              />
            </div>
            {importProgress.errorMessage && (
              <p className="mt-2 text-sm text-red-600">{importProgress.errorMessage}</p>
            )}
            {importProgress.failures?.length > 0 && (
              <ul className="mt-2 max-h-40 overflow-y-auto text-xs text-red-600">
                {importProgress.failures.map((failure) => (
                  <li key={failure.sheetRow}>
                    {tUtil("row_label")} {failure.sheetRow}: {failure.message}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Desktop Table Layout */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="w-full h-10 md:h-12 lg:h-14 bg-[#E52020] text-white hidden md:block">
          <div className="grid grid-cols-8 gap-3 md:gap-8 px-3 md:px-4 lg:px-8 py-3 md:py-4 font-medium text-sm md:text-sm lg:text-base">
            <div className="flex justify-center items-center">{t("index")}</div>
            <div className="flex justify-center items-center">{t("car_model")}</div>
            <div className="flex justify-center items-center">{t("plate")}</div>
            <div className="flex justify-center items-center">{t("color")}</div>
            <div className="flex justify-center items-center">{t("frame")}</div>
            <div className="flex justify-center items-center">{t("engine")}</div>
            <div className="flex justify-center items-center">{t("province")}</div>
            <div className="flex justify-center items-center">{t("action")}</div>
          </div>
        </div>

        {/* Desktop Rows */}
        <div className="divide-y divide-gray-200">
          {car?.map((item, index) => (
            <div
              key={index}
              className="hidden md:grid md:grid-cols-8 md:gap-2 text-center items-center w-full px-4 py-3 hover:bg-gray-50 cursor-pointer"
            >
              <div className="text-center">{(page - 1) * limit + index + 1}</div>
              <div className="text-center line-clamp-1">{item.model}</div>
              <div className="text-center line-clamp-1">{item.plateNumber}</div>
              <div className="text-center line-clamp-1">{item.color}</div>
              <div className="text-center line-clamp-1">{item.frameNumber}</div>
              <div className="text-center line-clamp-1">{item.engineNumber}</div>
              <div className="text-center line-clamp-1">{item.province}</div>
              <div className="flex justify-center gap-4">
                <Eye
                  onClick={() => handleToDetailCar(item.car_id)}
                  className="text-gray-600 w-4 h-4 md:w-5 md:h-5 hover:text-gray-800"
                />
                <Edit
                  className="text-gray-600 w-4 h-4 md:w-5 md:h-5 hover:text-gray-800"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCarId(item.car_id);
                    setShowEditCarForm(true);
                  }}
                />
                <Trash
                  className="text-gray-600 w-4 h-4 md:w-5 md:h-5 hover:text-gray-800"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(item.car_id);
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden divide-y divide-gray-200">
          {car?.map((item, index) => (
            <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-800 font-semibold">
                  {t("index")}: {(page - 1) * limit + index + 1}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="font-medium text-gray-500">{t("model")}:</span>
                  <span className="text-gray-800 text-right break-all">{item.model}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="font-medium text-gray-500">{t("plate")}:</span>
                  <span className="text-gray-800 text-right break-all">{item.plateNumber}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="font-medium text-gray-500">{t("color")}:</span>
                  <span className="text-gray-800 text-right break-all">{item.color}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="font-medium text-gray-500">{t("engine")}:</span>
                  <span className="text-gray-800 text-right break-all">{item.engineNumber}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="font-medium text-gray-500">{t("frame")}:</span>
                  <span className="text-gray-800 text-right break-all">{item.frameNumber}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="font-medium text-gray-500">{t("province")}:</span>
                  <span className="text-gray-800 text-right break-all">{item.province}</span>
                </div>
              </div>
              <div className="flex items-center justify-end gap-4 mt-4 pt-3 border-t border-gray-200">
                <button
                  onClick={() => handleToDetailCar(item.car_id)}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <Eye className="w-5 h-5 text-gray-700" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCarId(item.car_id);
                    setShowEditCarForm(true);
                  }}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 hover:bg-blue-200 transition-colors"
                >
                  <Edit className="w-5 h-5 text-blue-700" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(item.car_id); }}>
                  <Trash className="w-5 h-5 text-red-700" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination + Count */}
      <div className="flex justify-between items-center mt-4 gap-4 flex-wrap">

        {/* ສະແດງ range */}
        <div className="text-sm text-gray-500">
          {t("list")}{" "}
          <span className="font-semibold text-gray-700">{rangeStart} - {rangeEnd}</span>
          {" "}{t("from")}{" "}
          <span className="font-semibold text-gray-700">{totalCount}</span>
          {" "}{t("list")}
        </div>

        <div className="flex gap-4 items-center">

          {/* ໄປໜ້າ input */}
          <span className="text-sm text-gray-500">{t("to")}:</span>
          <input
            type="number"
            min={1}
            max={totalPage}
            value={inputPage}
            onChange={(e) => handleInputPageChange(e.target.value)}
            className="w-14 text-center border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-400"
          />
          <span className="text-sm text-gray-500">{t("from")} {totalPage}</span>

          {/* ‹‹ ໜ້າທຳອິດ */}
          <button
            onClick={() => handlePageChange(1)}
            disabled={page === 1}
            className={`px-3 py-1 rounded ${page === 1 ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            ‹‹
          </button>

          {/* ‹ ຖອຍຫຼັງ */}
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className={`px-3 py-1 rounded ${page === 1 ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            ‹
          </button>

          {/* ເລກໜ້າ */}
          {getPageNumbers().map((p) => (
            <button
              key={p}
              onClick={() => handlePageChange(p)}
              className={`px-3 py-1 rounded ${page === p ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
            >
              {p}
            </button>
          ))}

          {/* › ໜ້າຕໍ່ໄປ */}
          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPage || totalPage === 0}
            className={`px-3 py-1 rounded ${page === totalPage || totalPage === 0 ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            ›
          </button>

          {/* ›› ໜ້າສຸດທ້າຍ */}
          <button
            onClick={() => handlePageChange(totalPage)}
            disabled={page === totalPage || totalPage === 0}
            className={`px-3 py-1 rounded ${page === totalPage || totalPage === 0 ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            ››
          </button>

        </div>
      </div>

      <AddCarFormPopup
        show={showAddCarForm}
        onClose={() => setShowAddCarForm(false)}
        handleFetchCar={() => fetchData(page)}
      />

      <EditCarFormPopup
        show={showEditCarForm}
        onClose={() => setShowEditCarForm(false)}
        carId={carId}
        handleFetchCar={() => fetchData(page)}
      />
    </div>
  );
};

export default CarList;
