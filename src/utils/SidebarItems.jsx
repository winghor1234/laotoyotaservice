import { Home, Users, Gift, Car, Settings, Clock, MapPin, ShieldUser, MapPinHouse, CalendarCog, MapPinPlus, IdCard, House, Wrench, Store, ArrowLeftRight, Palette, Building2, Bolt } from "lucide-react";
import { LiaGiftsSolid } from "react-icons/lia";
import { FaPeopleArrows } from "react-icons/fa";
import { TbReportAnalytics } from "react-icons/tb";
import { MdOutlineAdminPanelSettings, MdOutlineHistory } from "react-icons/md";

export const getSidebarItems = (t, role) => [
    {
        id: "dashboard",
        icon: Home,
        label: t("dashboard"),
        path: "/user/dashboard",
    },
    {
        id: "fix_management",
        icon: Wrench,
        label: t("fix_management"),
        children: [
            {
                id: "appointment",
                icon: FaPeopleArrows,
                label: t("appointment"),
                path: "/user/booking",
            },
            {
                id: "workshop-fix",
                icon: House,
                label: t("car_repair"),
                path: "/user/workshop-fix",
            },
            {
                id: "setting-point",
                icon: Settings,
                label: t("time_point_setting"),
                path: "/user/setting-point",
            },
        ],
    },


    {
        id: "zone_time",
        icon: CalendarCog,
        label: t("zone_time_management"),
        children: [
            {
                id: "time",
                icon: Clock,
                label: t("time"),
                path: "/user/time",
            },
            {
                id: "zone",
                icon: MapPinHouse,
                label: t("zone"),
                path: "/user/zone",
            },
            {
                id: "time_zone",
                icon: MapPinPlus,
                label: t("time_zone"),
                path: "/user/time-fix",
            },
        ],
    },

    {
        id: "promotion",
        icon: Gift,
        label: t("promotion"),
        path: "/user/promotion",
    },
    {
        id: "reward",
        icon: LiaGiftsSolid,
        label: t("reward"),
        path: "/user/gift",
    },

    {
        id: "general",
        icon: Settings,
        label: t("general_management"),
        children: [
            {
                id: "car",
                icon: Car,
                label: t("car_info"),
                path: "/user/car",
            },
            {
                id: "color",
                icon: Palette,
                label: t("color_info"),
                path: "/user/color",
            },
            {
                id: "customer",
                icon: Users,
                label: t("customer_info"),
                path: "/user/user",
            },
            {
                id: "card",
                icon: IdCard,
                label: t("card_info"),
                path: "/user/card",
            },
            ...(role === "super_admin"
                ? [
                    {
                        id: "branch",
                        icon: MapPin,
                        label: t("branch_info"),
                        path: "/user/branch",
                    },
                    {
                        id: "store",
                        icon: Store,
                        label: t("store_info"),
                        path: "/user/store",
                    },
                    {
                        id: "transaction",
                        icon: ArrowLeftRight,
                        label: t("transaction_info"),
                        path: "/user/transaction",
                    },
                    {
                        id: "setting",
                        icon: Bolt,
                        label: t("setting"),
                        path: "/user/setting",
                    }
                ]
                : []),
        ],
    },

    ...(role === "super_admin"
        ? [
            {
                id: "backend",
                icon: MdOutlineAdminPanelSettings,
                label: t("backend_management"),
                children: [
                    {
                        id: "admin",
                        icon: MdOutlineAdminPanelSettings,
                        label: t("admin_info"),
                        path: "/user/admin",
                    },
                    {
                        id: "employee",
                        icon: ShieldUser,
                        label: t("employee_info"),
                        path: "/user/employee",
                    },
                ],
            },
        ]
        : []),

    {
        id: "service",
        icon: Settings,
        label: t("service"),
        path: "/user/servicing",
    },
    {
        id: "report",
        icon: TbReportAnalytics,
        label: t("report"),
        path: "/user/report",
    },
    ...(role === "super_admin"
        ? [
            {
                id: "auth-log",
                icon: MdOutlineHistory,
                label: t("auth_log"),
                path: "/user/auth-log",
            },
        ]
        : []),
];