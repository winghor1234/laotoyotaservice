
import { useTranslation } from "react-i18next";
import CurrencyInput from "react-currency-input-field";
import { useWorkShopRepair } from "../../component/schemaValidate/workShopRepairValidate/WorkShopRepairValidate";
import { useState } from "react";
import { X } from "lucide-react";

const WorkShopFix = ({ show, onClose }) => {
    const { t } = useTranslation("booking");
    const {
        register,
        handleSubmit,
        errors,
        submitForm,
        setValue,
        watch,
        cards,
        search,
        setSearch,
        showDropdown,
        setShowDropdown,
        cardDropdownRef,
        // calculated,
    } = useWorkShopRepair();

    const [selectedCard, setSelectedCard] = useState(null);

    const payment_currency = watch("payment_currency");
    const currencyText =
        payment_currency === "THB"
            ? "฿"
            : payment_currency === "USD"
                ? "$"
                : t("kip_text");

    // const totalPrice = calculated?.total || 0;

    if (!show) return null;

    return (
        <>
            {/* ✅ Backdrop: clicking this triggers onClose */}
            <div
                className="fixed inset-0 backdrop-brightness-50 bg-opacity-30 z-40 transition-opacity duration-300"
                onClick={onClose}
            />

            {/* ✅ Modal container: centered, above backdrop, clicks stop here */}
            <div
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-[800px] px-4"
                onClick={(e) => e.stopPropagation()}
            >
                <form
                    onSubmit={handleSubmit(submitForm)}
                    className="bg-white flex flex-col gap-6 p-4 sm:p-6 rounded-2xl max-h-[90vh] overflow-y-auto"
                >
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center">
                        {t("fix_title")}
                    </h2>

                    <div className="space-y-4 sm:space-y-6">
                        {/* card number */}
                        <div ref={cardDropdownRef} className="flex flex-col relative">
                            <input type="hidden" {...register("cardId")} />
                            <input
                                type="text"
                                value={search}
                                placeholder={t("select_car")}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setSelectedCard(null);
                                    setShowDropdown(true);
                                }}
                                onFocus={() => {
                                    if (!selectedCard) setShowDropdown(true);
                                }}
                                className="w-full py-2 sm:py-3.5 rounded-lg text-sm border border-gray-300 px-3 outline-none hover:border-red-500 focus:border-red-500"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setValue("cardId", "");
                                        setSelectedCard(null);
                                        setShowDropdown(true);
                                    }}
                                    className="absolute right-3 top-2/6 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                                >
                                    <X />
                                </button>
                            )}
                            {showDropdown && !selectedCard && (
                                <div className="absolute z-10 top-[65px] w-full bg-white border border-gray-300 rounded-lg max-h-[200px] overflow-y-auto shadow">
                                    {cards
                                        .filter((card) =>
                                            `${card.car?.frameNumber} ${card.car?.engineNumber} ${card.car?.plateNumber} ${card.card_type}`
                                                .toLowerCase()
                                                .includes(search.toLowerCase())
                                        )
                                        .map((card) => (
                                            <div
                                                key={card.card_id}
                                                onClick={() => {
                                                    setSearch(`${card.car?.frameNumber} ${card.car?.engineNumber} ${card.car?.plateNumber} ${card.card_type}`);
                                                    setSelectedCard(card);
                                                    setValue("cardId", card.card_id);
                                                    setShowDropdown(false);
                                                }}
                                                className="px-3 py-2 text-sm cursor-pointer hover:bg-red-600 hover:text-white"
                                            >
                                                {`${card.car?.frameNumber} || `}
                                                {card.car?.engineNumber && !["", "null", "undefined"].includes(String(card.car.engineNumber).trim().toLowerCase()) ? `${card.car.engineNumber} || ` : ""} 
                                                
                                                {card.car?.plateNumber && !["", "null", "undefined"].includes(String(card.car.plateNumber).trim().toLowerCase()) ? `${card.car.plateNumber} || ` : ""}
                                                {card.card_type} : {card.car?.total_point || 0}
                                            </div>
                                        ))}
                                </div>
                            )}
                            <div className="h-6">
                                {errors.cardId && <p className="text-red-500 text-sm">{errors.cardId.message}</p>}
                            </div>
                        </div>

                        {/* tax invoice code */}
                        <div className="flex flex-col">
                            <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("tax_invoice_code_text")}</label>
                            <input
                                {...register("tax_invoice_code")}
                                placeholder={t("tax_invoice_code_placeholder")}
                                className="w-full py-2 sm:py-3 px-3 sm:px-4 border border-gray-300 rounded-lg text-base outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors"
                            />
                            <div className="h-6">{errors.tax_invoice_code && <p className="text-red-500 text-sm">{errors.tax_invoice_code.message}</p>}</div>
                        </div>

                        {/* payment type */}
                        <div className="flex flex-col">
                            <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("payment_type_text")}</label>
                            <select
                                {...register("payment_type")}
                                className="w-full py-2 sm:py-3 px-3 sm:px-4 border border-gray-300 rounded-lg text-sm sm:text-base outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors"
                            >
                                <option disabled value="">{t("select_payment_type")}</option>
                                <option value="Cash">{t("cash")}</option>
                                <option value="Transfer">{t("transfer")}</option>
                            </select>
                            <div className="h-6">{errors.payment_type && <p className="text-red-500 text-sm">{errors.payment_type.message}</p>}</div>
                        </div>

                        {/* car info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col relative">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("kmLast_text")}</label>
                                <input
                                    {...register("kmLast")}
                                    placeholder={t("kmLast")}
                                    className="w-full py-2 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                />
                                <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 pointer-events-none">
                                    {t("km_text")}
                                </span>
                                <div className="h-6">{errors.kmLast && <p className="text-red-500 text-sm">{errors.kmLast.message}</p>}</div>
                            </div>
                            <div className="flex flex-col relative">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("kmNext_text")}</label>
                                <input
                                    {...register("kmNext")}
                                    placeholder={t("kmNext")}
                                    className="w-full py-2 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                />
                                <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 pointer-events-none">
                                    {t("km_text")}
                                </span>
                                <div className="h-6">{errors.kmNext && <p className="text-red-500 text-sm">{errors.kmNext.message}</p>}</div>
                            </div>
                        </div>

                        {/* Detail Fix */}
                        <div className="flex flex-col">
                            <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("Optional_text")}</label>
                            <textarea
                                {...register("detailFix")}
                                placeholder={t("detailFix")}
                                rows={3}
                                className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors resize-none"
                            />
                        </div>

                        {/* Payment Currency + Exchange Rate */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("payment_currency_text")}</label>
                                <select
                                    {...register("payment_currency")}
                                    className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none"
                                >
                                    <option value="LAK">{t("LAK")}</option>
                                    <option value="THB">{t("THB")}</option>
                                    <option value="USD">{t("USD")}</option>
                                </select>
                            </div>
                            <div className="flex flex-col relative">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("exchange_rate_text")}</label>
                                <CurrencyInput
                                    value={payment_currency === "LAK" ? "" : watch("exchange_rate")}
                                    disabled={payment_currency === "LAK"}
                                    placeholder={payment_currency === "LAK" ? t("no_exchange_Rate") : t("exchange_Rate")}
                                    groupSeparator=","
                                    decimalsLimit={2}
                                    className={`w-full py-3 sm:py-4 px-4 sm:px-6 border rounded-lg text-base sm:text-lg outline-none ${payment_currency === "LAK"
                                        ? "bg-gray-200 cursor-not-allowed text-gray-500"
                                        : "border-gray-300"
                                        }`}
                                    onValueChange={(value) =>
                                        setValue("exchange_rate", value ? Number(value) : "")
                                    }
                                />
                            </div>
                        </div>

                        {/* Labour */}
                        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col relative">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("labour_text")}</label>
                                <CurrencyInput
                                    placeholder={t("labour_total_placholder")}
                                    groupSeparator=","
                                    decimalsLimit={0}
                                    className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                    onValueChange={(value) => setValue("labour_total", Number(value) || 0)}
                                />
                                <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">
                                    {currencyText}
                                </span>
                                <div className="h-6">{errors.labour_total && <p className="text-red-500 text-sm">{errors.labour_total.message}</p>}</div>
                            </div>

                            <div className="flex items-center justify-center gap-4">
                                <div className="flex flex-col relative">
                                    <label className="mb-1 text-gray-500 text-sm sm:text-base">{t("labour_point_text")}</label>
                                    <CurrencyInput
                                        readOnly
                                        value={Number(watch("labour_point") || 0)}
                                        groupSeparator=","
                                        decimalsLimit={0}
                                        className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg text-base sm:text-lg outline-none shadow-sm pr-12"
                                    />
                                    <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">
                                        {t("point_text")}
                                    </span>
                                    <div className="h-6">{errors.labour_point && <p className="text-red-500 text-sm">{errors.labour_point.message}</p>}</div>
                                </div>
                                <div className="flex flex-col relative">
                                    <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("labour_discount_text")}</label>
                                    <CurrencyInput
                                        value={watch("labour_discount")}
                                        placeholder={t("labour_discount_placholder")}
                                        groupSeparator=","
                                        decimalsLimit={0}
                                        className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                        onKeyDown={(e) => {
                                            const input = e.currentTarget;
                                            if (["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) return;
                                            const selected = input.value.substring(input.selectionStart, input.selectionEnd);
                                            if (selected.length > 0) return;
                                            const rawValue = input.value.replace(/,/g, "");
                                            if (rawValue.length >= 2) e.preventDefault();
                                        }}
                                        onValueChange={(value) => setValue("labour_discount", value ? Number(value) : 0)}
                                    />
                                    <span className="absolute right-2 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">%</span>
                                    <div className="h-6">{errors.labour_discount && <p className="text-red-500 text-sm">{errors.labour_discount.message}</p>}</div>
                                </div>
                            </div>
                        </div> */}

                        {/* Part */}
                        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col relative">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("part_total_text")}</label>
                                <CurrencyInput
                                    placeholder={t("part_total_placholder")}
                                    groupSeparator=","
                                    decimalsLimit={0}
                                    className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                    onValueChange={(value) => setValue("part_total", Number(value) || 0)}
                                />
                                <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">
                                    {currencyText}
                                </span>
                                <div className="h-6">{errors.part_total && <p className="text-red-500 text-sm">{errors.part_total.message}</p>}</div>
                            </div>

                            <div className="flex items-center justify-center gap-4">
                                <div className="flex flex-col relative">
                                    <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("part_point_text")}</label>
                                    <CurrencyInput
                                        readOnly
                                        value={Number(watch("part_point") || 0)}
                                        groupSeparator=","
                                        decimalsLimit={0}
                                        className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg text-base sm:text-lg outline-none shadow-sm pr-12"
                                    />
                                    <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">
                                        {t("point_text")}
                                    </span>
                                    <div className="h-6">{errors.part_point && <p className="text-red-500 text-sm">{errors.part_point.message}</p>}</div>
                                </div>
                                <div className="flex flex-col relative">
                                    <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("part_discount_text")}</label>
                                    <CurrencyInput
                                        value={watch("part_discount")}
                                        placeholder={t("part_discount_placholder")}
                                        decimalsLimit={0}
                                        className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                        onKeyDown={(e) => {
                                            const input = e.currentTarget;
                                            if (["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) return;
                                            const selected = input.value.substring(input.selectionStart, input.selectionEnd);
                                            if (selected.length > 0) return;
                                            const rawValue = input.value.replace(/,/g, "");
                                            if (rawValue.length >= 2) e.preventDefault();
                                        }}
                                        onValueChange={(value) => setValue("part_discount", value ? Number(value) : 0)}
                                    />
                                    <span className="absolute right-2 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">%</span>
                                    <div className="h-6">{errors.part_discount && <p className="text-red-500 text-sm">{errors.part_discount.message}</p>}</div>
                                </div>
                            </div>
                        </div> */}


                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col relative">
                                <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("part_total_text")}</label>
                                <CurrencyInput
                                    placeholder={t("part_total_placholder")}
                                    groupSeparator=","
                                    decimalsLimit={0}
                                    className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                    // onValueChange={(value) => setValue("total_price", Number(value) || 0)}
                                    onValueChange={(value) =>
                                        setValue("total_price", Number(value) || 0, {
                                            shouldDirty: true,
                                            shouldValidate: true,
                                        })
                                    }
                                />
                                <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">
                                    {currencyText}
                                </span>
                                <div className="h-6">{errors.total_price && <p className="text-red-500 text-sm">{errors.total_price.message}</p>}</div>
                            </div>

                            <div className="flex items-center justify-center gap-4">
                                <div className="flex flex-col relative">
                                    <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("part_point_text")}</label>
                                    <CurrencyInput
                                        readOnly
                                        value={Number(watch("total_point") || 0)}
                                        groupSeparator=","
                                        decimalsLimit={0}
                                        className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg text-base sm:text-lg outline-none shadow-sm pr-12"
                                    />
                                    <span className="absolute right-4 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">
                                        {t("point_text")}
                                    </span>
                                    <div className="h-6">{errors.total_point && <p className="text-red-500 text-sm">{errors.total_point.message}</p>}</div>
                                </div>
                                <div className="flex flex-col relative">
                                    <label className="mb-1 text-gray-600 text-sm sm:text-base">{t("part_discount_text")}</label>
                                    <CurrencyInput
                                        value={watch("discount")}
                                        placeholder={t("part_discount_placholder")}
                                        decimalsLimit={0}
                                        className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 rounded-lg text-base sm:text-lg outline-none hover:border-red-500 focus:border-red-500 shadow-sm transition-colors pr-12"
                                        onKeyDown={(e) => {
                                            const input = e.currentTarget;
                                            if (["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) return;
                                            const selected = input.value.substring(input.selectionStart, input.selectionEnd);
                                            if (selected.length > 0) return;
                                            const rawValue = input.value.replace(/,/g, "");
                                            if (rawValue.length >= 2) e.preventDefault();
                                        }}
                                        // onValueChange={(value) => setValue("discount", value ? Number(value) : 0)}
                                        onValueChange={(value) =>
                                            setValue("discount", value ? Number(value) : 0, {
                                                shouldDirty: true,
                                                shouldValidate: true,
                                            })
                                        }
                                    />
                                    <span className="absolute right-2 inset-y-0 translate-y-1 flex items-center text-gray-500 text-base sm:text-lg">%</span>
                                    <div className="h-6">{errors.discount && <p className="text-red-500 text-sm">{errors.discount.message}</p>}</div>
                                </div>
                            </div>
                        </div>


                        {/* Total LAK */}
                        <div className="flex flex-col relative">
                            <h2 className="text-xl text-gray-600">{t("total_price_lak")}</h2>
                            {/* <CurrencyInput
                                readOnly
                                value={watch("total_price_lak")}
                                groupSeparator=","
                                decimalsLimit={0}
                                className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg text-base sm:text-lg outline-none"
                            /> */}
                            <CurrencyInput
                                readOnly
                                value={watch("total_price_lak") || 0}
                                groupSeparator=","
                                decimalsLimit={0}
                                className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg text-base sm:text-lg outline-none"
                            />
                            <span className="absolute right-4 inset-y-0 flex items-center text-gray-500 text-base sm:text-lg">
                                {t("kip_text")}
                            </span>
                        </div>

                        {/* total Point */}
                        {/* <div className="flex flex-col relative">
                            <h2 className="text-xl text-gray-600">{t("totalPoint")}</h2>
                            <CurrencyInput
                                readOnly
                                value={watch("totalPoint")}
                                groupSeparator=","
                                decimalsLimit={0}
                                className="w-full py-3 sm:py-4 px-4 sm:px-6 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg text-base sm:text-lg outline-none shadow-sm pr-12"
                            />
                            <span className="absolute right-4 inset-y-0 translate-y-3 flex items-center text-gray-500 text-base sm:text-lg">
                                {t("point_text")}
                            </span>
                        </div> */}
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg w-full sm:w-32 h-12 cursor-pointer transition-colors text-sm sm:text-base"
                        >
                            {t("cancel")}
                        </button>
                        <button
                            type="submit"
                            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg w-full sm:w-32 h-12 cursor-pointer transition-colors text-sm sm:text-base"
                        >
                            {t("submit")}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default WorkShopFix;