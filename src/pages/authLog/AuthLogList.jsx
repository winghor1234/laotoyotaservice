import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import axiosInstance from "../../utils/AxiosInstance";
import APIPath from "../../api/APIPath";
import { getAuthActionLabel } from "../../utils/AuthAction";
import SelectDate from "../../utils/SelectDate";
import useServerFilterPagination from "../../utils/useServerFilterPagination";

const AuthLogList = () => {
    const { t } = useTranslation("authLog");
    const {
        data: logs,
        page,
        totalPage,
        totalCount,
        rangeStart,
        rangeEnd,
        inputPage,
        search,
        handleSearch,
        handleDateChange,
        handlePageChange,
        handleInputPageChange,
        fetchData,
        getPageNumbers,
    } = useServerFilterPagination({
        apiCall: ({ page, limit, search, startDate, endDate }) => {
            return axiosInstance.get(APIPath.GET_AUTH_LOGS, {
                params: {
                    page,
                    limit,
                    search: search?.trim() || undefined,
                    startDate: startDate?.toISOString(),
                    endDate: endDate?.toISOString(),
                },
            });
        },
    });

    useEffect(() => {
        fetchData();
    }, []);

    const formatDate = (value) => {
        if (!value) return "-";

        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "-";

        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const year = String(date.getFullYear()).slice(-2);
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");

        return `${month}/${day}/${year} ${hours}:${minutes}`;
    };

    return (
        <div>
            <div className="mb-6 [&>div>button]:hidden [&>div>div]:lg:w-80 [&>div>div]:lg:max-w-none">
                <SelectDate
                    searchValue={search}
                    onSearchChange={handleSearch}
                    onDateChange={handleDateChange}
                />
            </div>

            <>
                    <div className="md:hidden space-y-4 mb-6">
                        {logs.length === 0 ? (
                            <div className="text-gray-500 text-center py-10">{t("no_logs")}</div>
                        ) : logs.map((log) => (
                            <div key={log.authlog_id} className="bg-white rounded-lg shadow-md p-4">
                                <div className="flex items-center justify-between gap-3 mb-3">
                                    <div className="font-semibold text-gray-900">{getAuthActionLabel(log.action, t)}</div>
                                    <div className="text-sm text-gray-500">{formatDate(log.createdAt)}</div>
                                </div>
                                <div className="grid grid-cols-1 gap-2 text-sm">
                                    <div className="flex justify-between gap-3"><span className="text-gray-500">{t("user")}:</span><span className="text-right text-gray-900">{log.user?.username || "-"}</span></div>
                                    <div className="flex justify-between gap-3"><span className="text-gray-500">{t("phone")}:</span><span className="text-right text-gray-900">{log.phoneNumber || "-"}</span></div>
                                    <div className="flex justify-between gap-3"><span className="text-gray-500">{t("role")}:</span><span className="text-right text-gray-900">{log.role || "-"}</span></div>
                                    <div className="flex justify-between gap-3"><span className="text-gray-500">{t("method")}:</span><span className="text-right text-gray-900">{log.method || "-"}</span></div>
                                    <div className="flex justify-between gap-3"><span className="text-gray-500">{t("ip")}:</span><span className="text-right text-gray-900 break-all">{log.ip || "-"}</span></div>
                                    <div className="flex justify-between gap-3"><span className="text-gray-500">{t("user_agent")}:</span><span className="text-right text-gray-900 break-all">{log.userAgent || "-"}</span></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="hidden md:block bg-white rounded-lg shadow-sm overflow-hidden w-full">
                        <div className="w-full h-10 md:h-12 lg:h-14 bg-[#E52020] text-white">
                            <div className="grid grid-cols-8 gap-3 md:gap-4 px-3 md:px-4 lg:px-6 h-full items-center font-medium text-sm lg:text-base">
                                <div className="text-center">{t("date")}</div>
                                <div className="text-center">{t("action")}</div>
                                <div className="text-center">{t("user")}</div>
                                <div className="text-center">{t("phone")}</div>
                                <div className="text-center">{t("role")}</div>
                                <div className="text-center">{t("method")}</div>
                                <div className="text-center">{t("ip")}</div>
                                <div className="text-center">{t("user_agent")}</div>
                            </div>
                        </div>
                        <div className="divide-y divide-gray-200 max-h-[490px] overflow-y-auto">
                            {logs.length === 0 ? (
                                <div className="text-gray-500 text-center py-10">{t("no_logs")}</div>
                            ) : logs.map((log) => (
                                <div key={log.authlog_id} className="grid grid-cols-8 gap-3 md:gap-4 px-2 md:px-3 lg:px-4 h-12 md:h-14 lg:h-12 items-center hover:bg-gray-50 transition-colors">
                                    <div className="text-xs md:text-sm lg:text-base text-center">{formatDate(log.createdAt)}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center">{getAuthActionLabel(log.action, t)}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center line-clamp-1">{log.user?.username || "-"}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center line-clamp-1">{log.phoneNumber || "-"}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center line-clamp-1">{log.role || "-"}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center line-clamp-1">{log.method || "-"}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center line-clamp-1">{log.ip || "-"}</div>
                                    <div className="text-xs md:text-sm lg:text-base text-center line-clamp-1" title={log.userAgent || ""}>{log.userAgent || "-"}</div>
                                </div>
                            ))}
                        </div>
                    </div>
            </>

                <div className="flex justify-between items-center mt-4 gap-4 flex-wrap">
                    <div className="text-sm text-gray-500">
                        {t("list")}{" "}
                        <span className="font-semibold text-gray-700">{rangeStart} - {rangeEnd}</span>
                        {" "}{t("from")}{" "}
                        <span className="font-semibold text-gray-700">{totalCount}</span>
                        {" "}{t("list")}
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className="text-sm text-gray-500">{t("to")}:</span>
                        <input
                            type="number"
                            min={1}
                            max={totalPage}
                            value={inputPage}
                            onChange={(event) => handleInputPageChange(event.target.value)}
                            className="w-14 text-center border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-400"
                        />
                        <span className="text-sm text-gray-500">{t("from")} {totalPage}</span>
                        <button
                            type="button"
                            onClick={() => handlePageChange(1)}
                            disabled={page <= 1}
                            className={`px-3 py-1 rounded ${page <= 1 ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
                        >
                            ‹‹
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePageChange(page - 1)}
                            disabled={page <= 1}
                            className={`px-3 py-1 rounded ${page <= 1 ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
                        >
                            ‹
                        </button>
                        {getPageNumbers().map((pageNumber) => (
                            <button
                                key={pageNumber}
                                type="button"
                                onClick={() => handlePageChange(pageNumber)}
                                className={`px-3 py-1 rounded ${page === pageNumber ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                            >
                                {pageNumber}
                            </button>
                        ))}
                        <button
                            type="button"
                            onClick={() => handlePageChange(page + 1)}
                            disabled={page >= totalPage}
                            className={`px-3 py-1 rounded ${page >= totalPage ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
                        >
                            ›
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePageChange(totalPage)}
                            disabled={page >= totalPage}
                            className={`px-3 py-1 rounded ${page >= totalPage ? "bg-gray-100 text-gray-400" : "bg-gray-200 hover:bg-gray-300"}`}
                        >
                            ››
                        </button>
                    </div>
                </div>
        </div>
    );
};

export default AuthLogList;
