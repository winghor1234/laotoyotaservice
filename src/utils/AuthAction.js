export const AUTH_ACTION = Object.freeze({
    LOGIN: "login",
    LOGIN_FAILED: "login_failed",
    LOGOUT: "logout",
});

export const getAuthActionLabel = (action, translate) => {
    switch (action) {
        case AUTH_ACTION.LOGIN:
            return translate("login");
        case AUTH_ACTION.LOGIN_FAILED:
            return translate("login_failed");
        case AUTH_ACTION.LOGOUT:
            return translate("logout");
        default:
            return action || "-";
    }
};
