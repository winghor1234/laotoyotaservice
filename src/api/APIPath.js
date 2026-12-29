export default class APIPath {
    static BASE_URL = import.meta.env.VITE_API_URL;

    // Auth / User API
    static REGISTER = `${this.BASE_URL}/user/register`;
    static INSERT_CUSTOMER = `${this.BASE_URL}/user/insertCustomer`;
    static LOGIN = `${this.BASE_URL}/user/login`;
    static LOGIN_ADMIN = `${this.BASE_URL}/user/loginAdmin`;
    static LOGOUT = `${this.BASE_URL}/user/logout`;
    static INSERT_ADMIN = `${this.BASE_URL}/user/registerAdmin`;
    static GET_AUTH_LOGS = `${this.BASE_URL}/authlog/getAll`;
    static SELECT_ALL_USER = `${this.BASE_URL}/user/selAll`;
    static SELECT_ONE_USER(id) { return `${this.BASE_URL}/user/selOne/${id}` }
    static SEARCH = `${this.BASE_URL}/user/search`;
    static GET_PROFILE = `${this.BASE_URL}/user/profile`;
    static GET_ALL_USER = `${this.BASE_URL}/user/getAll`;
    static GET_ALL_USER_GENERAL = `${this.BASE_URL}/user/getAllGeneral`;
    static EXPORT_CUSTOMER = `${this.BASE_URL}/user/exportCustomer`;
    static EXPORT_ADMIN = `${this.BASE_URL}/user/exportAdmin`;
    static FORGOT = `${this.BASE_URL}/user/forgot`;
    static CHANGE_PASSWORD = `${this.BASE_URL}/user/changePassword`;
    static CHANGE_CUSTOMER_PASSWORD(id) { return `${this.BASE_URL}/user/changeCustomerPassword/${id}` }
    static REFRESH = `${this.BASE_URL}/user/refresh`;
    static UPDATE_PROFILE = `${this.BASE_URL}/user/update`;
    static UPDATE_CUSTOMER(id) { return `${this.BASE_URL}/user/update/${id}` };
    static UPDATE_POINT = `${this.BASE_URL}/user/updatePoint`;
    static CHANGE_STATUS_USER(id) { return `${this.BASE_URL}/user/changeStatusUser/${id}` }
    static RESET_CUSTOMER_PASSWORD(id) { return `${this.BASE_URL}/user/resetCutomerPassword/${id}` }
    static DELETE_USER = `${this.BASE_URL}/user/delete`;
    static DELETE_CUSTOMER(id) { return `${this.BASE_URL}/user/delete/${id}` };



    // Gift Card API
    static SELECT_ALL_GIFT = `${this.BASE_URL}/giftcard/selAll`;
    static SELECT_ONE_GIFT(id) { return `${this.BASE_URL}/giftcard/selOne/${id}` }
    static GET_ALL_GIFT_CARD = `${this.BASE_URL}/giftcard/getAll`;
    static EXPORT_GIFT_CARD = `${this.BASE_URL}/giftcard/export`;
    static CREATE_GIFT = `${this.BASE_URL}/giftcard/insert`
    static UPDATE_GIFT(id) { return `${this.BASE_URL}/giftcard/update/${id}` }
    static UPDATE_GIFT_STATUS(id) { return `${this.BASE_URL}/giftcard/updateStatus/${id}` }
    static DELETE_GIFT(id) { return `${this.BASE_URL}/giftcard/delete/${id}` }

    // Gift History API
    static SELECT_ALL_GIFT_HISTORY = `${this.BASE_URL}/gifthistory/selAll`;
    static SELECT_ONE_GIFT_HISTORY(id) { return `${this.BASE_URL}/gifthistory/selOne/${id}` }
    static GET_ALL_GIFT_HISTORY = `${this.BASE_URL}/gifthistory/getAll`;
    static EXPORT_GIFT_HISTORY = `${this.BASE_URL}/gifthistory/export`;
    static CREATE_GIFT_HISTORY = `${this.BASE_URL}/gifthistory/insert`;
    // static UPDATE_GIFT_HISTORY(id) { return `${this.BASE_URL}/gifthistory/update/${id}` }
    static RETURN_POINT_GIFT_HISTORY(id) { return `${this.BASE_URL}/gifthistory/returnPoint/${id}` }
    static CONFIRM_GIFT_HISTORY(id) { return `${this.BASE_URL}/gifthistory/confirm/${id}` }
    static CANCEL_GIFT_HISTORY(id) { return `${this.BASE_URL}/gifthistory/cancel/${id}` }


    // Fix API
    static SELECT_ALL_FIX = `${this.BASE_URL}/fix/selAll`;
    static SEARCH_FIX = `${this.BASE_URL}/fix/search`;
    static SELECT_ONE_FIX(id) { return `${this.BASE_URL}/fix/selOne/${id}` }
    static SELECT_FIX_BY_BOOKING(id) { return `${this.BASE_URL}/fix/selByBooking/${id}` }
    static SELECT_FIX_BY_STATUS = `${this.BASE_URL}/fix/selByStatus`;
    // static GET_ALL_FIX = `${this.BASE_URL}/fix/getAll`;
    static GET_ALL_FIX_FROM_WORKSHOP = `${this.BASE_URL}/fix/getAllByWorkshop`;
    static GET_ALL_FIX_FROM_BOOKING = `${this.BASE_URL}/fix/getAllByBooking`;
    static GET_ALL_FIX_BY_BRANCH(branch_id) { return `${this.BASE_URL}/fix/getAllByBranchFromBooking/${branch_id}` };
    static GET_ALL_FIX_BY_BRANCH_FROM_WORKSHOP(branch_id) { return `${this.BASE_URL}/fix/getAllByBranchFromWorkshop/${branch_id}` };
    static GET_SETTING = `${this.BASE_URL}/fix/setting`;
    static EXPORT_FIX = `${this.BASE_URL}/fix/export`;
    static EXPORT_WORKSHOP_FIX = `${this.BASE_URL}/fix/exportWorkshopFix`;
    static CREATE_FIX = `${this.BASE_URL}/fix/insert`;
    static CREATE_SETTING_POINT = `${this.BASE_URL}/fix/setting`;
    static WORKSHOP_FIX = `${this.BASE_URL}/fix/workshop`;
    static WORKSHOP_FIX_IMPORT = `${this.BASE_URL}/fix/workshopImport`;
    static UPDATE_FIX(id) { return `${this.BASE_URL}/fix/update/${id}` }
    static UPDATE_FIX_STATUS(id) { return `${this.BASE_URL}/fix/updateStatus/${id}` }
    static DELETE_FIX(id) { return `${this.BASE_URL}/fix/delete/${id}` }

    // Promotion API
    static SELECT_ALL_PROMOTION = `${this.BASE_URL}/promotion/selAll`;
    static SELECT_ONE_PROMOTION(id) { return `${this.BASE_URL}/promotion/selOne/${id}` }
    static GET_ALL_PROMOTION = `${this.BASE_URL}/promotion/getAll`;
    static EXPORT_PROMOTION = `${this.BASE_URL}/promotion/export`;
    static CREATE_PROMOTION = `${this.BASE_URL}/promotion/insert`;
    static UPDATE_PROMOTION(id) { return `${this.BASE_URL}/promotion/update/${id}` }
    static UPDATE_PROMOTION_STATUS(id) { return `${this.BASE_URL}/promotion/updateStatus/${id}` }
    static DELETE_PROMOTION(id) { return `${this.BASE_URL}/promotion/delete/${id}` }


    // Booking API
    static SELECT_ALL_BOOKING = `${this.BASE_URL}/booking/selAll`;
    static SEARCH_BOOKING = `${this.BASE_URL}/booking/search`;
    static SELECT_ONE_BOOKING(booking_id) { return `${this.BASE_URL}/booking/selOne/${booking_id}` }
    static SELECT_BY_USER = `${this.BASE_URL}/booking/selByUser`;
    static SELECT_BOOKING_BY_STATUS = `${this.BASE_URL}/booking/selByStatus`;
    static SELECT_BOOKING_BY_BRANCH(branch_id) { return `${this.BASE_URL}/booking/selByBranch/${branch_id}` };
    static GET_ALL_BOOKING = `${this.BASE_URL}/booking/getAll`;
    static GET_ALL_BOOKING_BY_BRANCH(branch_id) { return `${this.BASE_URL}/booking/getAllByBranch/${branch_id}` };
    static CREATE_BOOKING = `${this.BASE_URL}/booking/insert`;
    static EXPORT_BOOKING = `${this.BASE_URL}/booking/export`;
    static UPDATE_BOOKING(id) { return `${this.BASE_URL}/booking/update/${id}` }
    static UPDATE_BOOKING_STATUS(id) { return `${this.BASE_URL}/booking/updateStatus/${id}` }
    static DELETE_BOOKING(id) { return `${this.BASE_URL}/booking/delete/${id}` }

    // Booking Detail API
    static CREATE_BOOKING_DETAIL = `${this.BASE_URL}/bookingDetail/insert`
    static SELECT_BOOKING_DETAIL_BY(bookingId) { return `${this.BASE_URL}/bookingDetail/selBy/${bookingId}` }



    // Car API
    static SELECT_ALL_CAR = `${this.BASE_URL}/car/selAll`;
    static SEARCH_CAR = `${this.BASE_URL}/car/search`;
    static SELECT_ONE_CAR(id) { return `${this.BASE_URL}/car/selOne/${id}` }
    static SELECT_CAR_BY(id) { return `${this.BASE_URL}/car/selBy/${id}` }
    static GET_ALL_CAR = `${this.BASE_URL}/car/getAll`;
    static EXPORT_CAR = `${this.BASE_URL}/car/export`;
    static CREATE_CAR = `${this.BASE_URL}/car/insert`;
    static IMPORT_CAR_BULK = `${this.BASE_URL}/car/insert/bulk`;
    static UPDATE_CAR(id) { return `${this.BASE_URL}/car/update/${id}` }
    static DELETE_CAR(id) { return `${this.BASE_URL}/car/delete/${id}` }
    // static DELETE_ALL_CAR = `${this.BASE_URL}/car/deleteAll` NEW


    // Service API
    static SELECT_ALL_SERVICE = `${this.BASE_URL}/service/selAll`;
    static SELECT_ONE_SERVICE(id) { return `${this.BASE_URL}/service/selOne/${id}` }
    static GET_ALL_SERVICE = `${this.BASE_URL}/service/getAll`;
    static EXPORT_SERVICE = `${this.BASE_URL}/service/export`;
    static CREATE_SERVICE = `${this.BASE_URL}/service/insert`;
    static UPDATE_SERVICE(id) { return `${this.BASE_URL}/service/update/${id}` }
    static DELETE_SERVICE(id) { return `${this.BASE_URL}/service/delete/${id}` }


    // Time API
    static SELECT_ALL_TIME = `${this.BASE_URL}/time/selAll`;
    static SELECT_ALL_TIME_RECORDS = `${this.BASE_URL}/time/all`;
    static SEARCH_TIME = `${this.BASE_URL}/time/search`;
    static SELECT_ONE_TIME(id) { return `${this.BASE_URL}/time/selOne/${id}` }
    static SELECT_TIME_BY_BRANCH(id) { return `${this.BASE_URL}/time/selBy/${id}` }
    static GET_ALL_TIME = `${this.BASE_URL}/time/getAll`;
    static EXPORT_TIME = `${this.BASE_URL}/time/export`;
    static CREATE_TIME = `${this.BASE_URL}/time/insert`;
    static UPDATE_TIME(id) { return `${this.BASE_URL}/time/update/${id}` }
    static UPDATE_TIME_STATUS(id) { return `${this.BASE_URL}/time/updateStatus/${id}` }
    static UPDATE_TIME_QTY(id) { return `${this.BASE_URL}/time/updateQty/${id}` }
    static DELETE_TIME(id) { return `${this.BASE_URL}/time/delete/${id}` }




    // Zone API
    static SELECT_ALL_ZONE = `${this.BASE_URL}/zone/selAll`;
    static SEARCH_ZONE = `${this.BASE_URL}/zone/search`;
    static SELECT_ONE_ZONE(id) { return `${this.BASE_URL}/zone/selOne/${id}` }
    static SELECT_ZONE_BY(id) { return `${this.BASE_URL}/zone/selBy/${id}` }
    static GET_ALL_ZONE = `${this.BASE_URL}/zone/getAll`;
    static EXPORT_ZONE = `${this.BASE_URL}/zone/export`;
    static CREATE_ZONE = `${this.BASE_URL}/zone/insert`;
    static UPDATE_ZONE(id) { return `${this.BASE_URL}/zone/update/${id}` }
    static UPDATE_ZONE_STATUS(id) { return `${this.BASE_URL}/zone/updateStatus/${id}` }
    static DELETE_ZONE(id) { return `${this.BASE_URL}/zone/delete/${id}` }


    // Branch API
    static SELECT_ALL_BRANCH = `${this.BASE_URL}/branch/selAll`
    static SELECT_ONE_BRANCH(id) { return `${this.BASE_URL}/branch/selOne/${id}` }
    static GET_ALL_BRANCH = `${this.BASE_URL}/branch/getAll`
    static EXPORT_BRANCH = `${this.BASE_URL}/branch/export`
    static CREATE_BRANCH = `${this.BASE_URL}/branch/insert`
    static UPDATE_BRANCH(id) { return `${this.BASE_URL}/branch/update/${id}` }
    static DELETE_BRANCH(id) { return `${this.BASE_URL}/branch/delete/${id}` }



    // Employee API
    static SELECT_ALL_EMPLOYEE = `${this.BASE_URL}/employee/selAll`
    static SELECT_ONE_EMPLOYEE(id) { return `${this.BASE_URL}/employee/selOne/${id}` }
    static GET_ALL_EMPLOYEE = `${this.BASE_URL}/employee/getAll`
    static EXPORT_EMPLOYEE = `${this.BASE_URL}/employee/export`
    static CREATE_EMPLOYEE = `${this.BASE_URL}/employee/insert`
    static UPDATE_EMPLOYEE(id) { return `${this.BASE_URL}/employee/update/${id}` }
    static DELETE_EMPLOYEE(id) { return `${this.BASE_URL}/employee/delete/${id}` }


    // time Fix
    static SEARCH_TIME_FIX = `${this.BASE_URL}/timefix/search`;
    static SELECT_ALL_TIME_FIX = `${this.BASE_URL}/timefix/selAll`;
    static SELECT_ONE_TIME_FIX(id) { return `${this.BASE_URL}/timefix/selOne/${id}` }
    static GET_ALL_TIME_FIX = `${this.BASE_URL}/timefix/getAll`;
    static CREATE_TIME_FIX = `${this.BASE_URL}/timefix/insert`;
    static UPDATE_TIME_FIX(id) { return `${this.BASE_URL}/timefix/update/${id}` }
    static DELETE_TIME_FIX(id) { return `${this.BASE_URL}/timefix/delete/${id}` }


    // Store API
    static SELECT_ALL_STORE = `${this.BASE_URL}/store/selAll`;
    static SELECT_ONE_STORE(id) { return `${this.BASE_URL}/store/selOne/${id}` }
    static GET_ALL_STORE = `${this.BASE_URL}/store/getAll`;
    static CREATE_STORE = `${this.BASE_URL}/store/insert`;
    static UPDATE_STORE(id) { return `${this.BASE_URL}/store/update/${id}` }
    static UPDATE_STORE_STATUS(id) { return `${this.BASE_URL}/store/updateStatus/${id}` }
    static DELETE_STORE(id) { return `${this.BASE_URL}/store/delete/${id}` }

    // Transaction API
    static SELECT_ALL_TRANSACTION = `${this.BASE_URL}/transaction/selAll`;
    static SELECT_ONE_TRANSACTION(id) { return `${this.BASE_URL}/transaction/selOne/${id}` }
    static GET_ALL_TRANSACTION = `${this.BASE_URL}/transaction/getAll`;
    static SELECT_TRANSACTION_BY_USER = `${this.BASE_URL}/transaction/selByUser`;
    static CREATE_TRANSACTION = `${this.BASE_URL}/transaction/insert`;
    static DELETE_TRANSACTION(id) { return `${this.BASE_URL}/transaction/delete/${id}` }
    static EXPORT_TRANSACTION = `${this.BASE_URL}/transaction/export`;


    // notification
    static SEND_NOTIFICATION = `${this.BASE_URL}/noti/send`;


    // Color API
    static SELECT_ALL_COLOR = `${this.BASE_URL}/color/selAll`;
    static SELECT_ONE_COLOR(id) { return `${this.BASE_URL}/color/selOne/${id}` }
    static GET_ALL_COLOR = `${this.BASE_URL}/color/getAll`;
    static CREATE_COLOR = `${this.BASE_URL}/color/insert`;
    static UPDATE_COLOR(id) { return `${this.BASE_URL}/color/update/${id}` }
    static DELETE_COLOR(id) { return `${this.BASE_URL}/color/delete/${id}` }


    // card
    static SELECT_ALL_CARD = `${this.BASE_URL}/card/selAll`;
    static SELECT_ONE_CARD(id) { return `${this.BASE_URL}/card/selOne/${id}` }
    static GET_ALL_CARD = `${this.BASE_URL}/card/getAll`;
    static EXPORT_CARD = `${this.BASE_URL}/card/export`;
    static CREATE_CARD = `${this.BASE_URL}/card/insert`;
    static UPDATE_CARD(id) { return `${this.BASE_URL}/card/update/${id}` }
    static DELETE_CARD(id) { return `${this.BASE_URL}/card/delete/${id}` }


    // product
    static SELECT_ALL_PRODUCTS = `${this.BASE_URL}/product/selAll`;
    static SELECT_ONE_PRODUCT(id) { return `${this.BASE_URL}/product/selOne/${id}` }
    static GET_ALL_PRODUCTS = `${this.BASE_URL}/product/getAll`;
    static CREATE_PRODUCT = `${this.BASE_URL}/product/insert`;
    static UPDATE_PRODUCT(id) { return `${this.BASE_URL}/product/update/${id}` }
    static UPDATE_PRODUCT_STATUS(id) { return `${this.BASE_URL}/product/updateStatus/${id}` }
    static DELETE_PRODUCT(id) { return `${this.BASE_URL}/product/delete/${id}` }



    // setting
    static SELECT_SETTING = `${this.BASE_URL}/setting/sel` 
    static CREATE_SETTING = `${this.BASE_URL}/setting/insert`;
    static UPDATE_SETTING = `${this.BASE_URL}/setting/update` 


}
