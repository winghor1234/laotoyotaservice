import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../layout/Layout";
import Success from "../pages/Booking/success/Success";
import ReceiverCarDetail from "../pages/Booking/approve/ReceiverCarDetail";
import SuccessDetail from "../pages/Booking/success/SuccessDetail";
import Dashboard from "../pages/dashboard/Dashboard";
import Servicing from "../pages/servicing/Servicing";
import HistoryService from "../pages/servicing/servicingHistory/HistoryService";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ProtectedRoute from "../middleware/ProtectedRoute";
import PublicRoute from "../middleware/PublicRoute";
import UpdateProfile from "../pages/auth/UpdateProfile";
import ChangePassword from "../pages/auth/ChangePassword";
import DetailService from "../pages/servicing/serviceInformation/DetailService";
import DetailPromotion from "../pages/promotion/DetailPromotion";
import Gift from "../pages/gift/Gift";
import GiftHistoryList from "../pages/gift/giftHistory/GiftHistoryList";
import CarList from "../pages/Car/CarList";
import Booking from "../pages/Booking/Booking";
import Approve from "../pages/Booking/approve/Approve";
import PromotionList from "../pages/promotion/PromotionList";
import GiftList from "../pages/gift/giftData/GiftList";
import ServiceList from "../pages/servicing/serviceInformation/ServiceList";

import ReportList from "../pages/report/ReportList";
import AuthLogList from "../pages/authLog/AuthLogList";
import FixList from "../pages/Booking/fix/FixList";
import FixDetails from "../pages/Booking/fix/FixDetails";
import BookingSuccess from "../pages/Booking/approve/BookingSuccess";
import Auth from "../pages/auth/Auth";
import BillDetail from "../pages/Booking/fix/BillDetail";
import AdminList from "../pages/admin/AdminList";
import UserList from "../pages/user/UserList";
import BranchList from "../pages/branch/BranchList";
import DetailBranch from "../pages/branch/DetailBranch";
import EmployeeList from "../pages/employee/EmployeeList";
import DetailEmployee from "../pages/employee/DetailEmployee";
import DetailGift from "../pages/gift/giftData/DetailGift";
import DetailAdmin from "../pages/admin/DetailAdmin";
import DetailCar from "../pages/Car/DetailCar";
import DetailGiftHistory from "../pages/gift/giftHistory/DetailGiftHistory";
import DetailUser from "../pages/user/DetailUser";
import CancelDetail from "../pages/Booking/cancel/CancelDetail";
import Cancel from "../pages/Booking/cancel/Cancel";
import ZoneDetail from "../pages/zone/ZoneDetail";
import ZoneList from "../pages/zone/ZoneList";
import TimeList from "../pages/time/TimeList";
import TimeDetail from "../pages/time/TimeDetail";
import TimeFixList from "../pages/timeFix/TimeFixList";
import TimeFixDerail from "../pages/timeFix/TimeFixDetail";
import CardList from "../pages/card/CardList";
import CardDetail from "../pages/card/CardDetail";
import PointSetting from "../pages/SettingPoint/SettinggPoints";
import WorkShopFixList from "../pages/workshopRepair/WorkShopFixlList";
import FixBillDetail from "../pages/workshopRepair/FixBillDetail";
import WorkShopFixDetail from "../pages/workshopRepair/WorkShopFixDetail";
import ExchangeGiftHistoryList from "../pages/gift/exchangeGiftHistoy/ExchangeGiftHistoryList";
import CanceledGiftHistoryList from "../pages/gift/canceledGiftHistory/CanceledGiftHistoryList";
import StoreList from "../pages/store/StoreList";
import DetailStore from "../pages/store/DetailStore";
import TransactionList from "../pages/transaction/StoreTransactionList";
import DetailTransaction from "../pages/transaction/DetailTransaction";
import ColorList from "../pages/color/ColorList";
import ProductDetail from "../pages/store/Productdetail";
import Transaction from "../pages/transaction/Transaction";
import StoreTransactionList from "../pages/transaction/StoreTransactionList";
import FixTransactionList from "../pages/transaction/FixTransactionList";
import WorkshopTransactionList from "../pages/transaction/WorkshopTransactionList";
import WorkshopTransactionFixDetail from "../pages/transaction/WorkshopTransactionFixDetail";
import FixTransactionDetail from "../pages/transaction/FixtransactionDetail";
import Setting from "../pages/setting/Setting";


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PublicRoute>
        <Auth />
      </PublicRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <Login />
        ),
      },
      {
        path: "register",
        element: (
          <Register />
        ),
      },
      {
        path: "forgot-password",
        element: (
          <ForgotPassword />

        ),
      },
    ],
  },

  {
    path: "/user",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "booking",
        element: <Booking />,
        children: [
          {
            index: true,
            element: <Approve />,
          },
          {
            path: "fix",
            element: <FixList />,
          },
          {
            path: "cancel",
            element: <Cancel />,
          },
          {
            path: "success",
            element: <Success />,
          },
        ],
      },
      {
        path: "workshop-fix",
        element: <WorkShopFixList />
      },
      {
        path: "workshop-fix-bill-detail/:id",
        element: <FixBillDetail />,
      },
      {
        path: "WorkShopFixDetail/:id",
        element: <WorkShopFixDetail />,
      },
      {
        path: "setting-point",
        element: <PointSetting />,
      },
      {
        path: "receiverCarDetail/:id",
        element: <ReceiverCarDetail />,
      },
      {
        path: "fixDetail/:id",
        element: <FixDetails />,
      },
      {
        path: "bookingSuccess/:id",
        element: <BookingSuccess />,
      },
      {
        path: "successDetail/:id",
        element: <SuccessDetail />,
      },
      {
        path: "billDetail/:id",
        element: <BillDetail />,
      },
      {
        path: "cancel-detail/:id",
        element: <CancelDetail />,
      },
      {
        path: "car",
        element: <CarList />,
      },
      {
        path: "color",
        element: <ColorList />,
      },
      {
        path: "gift",
        element: <Gift />,
        children: [
          {
            index: true,
            element: <GiftList />,
          },
          {
            path: "exchange-gift",
            element: <ExchangeGiftHistoryList />,
          },
          {
            path: "gift-history",
            element: <GiftHistoryList />,
          },
          {
            path: "gift-canceled-history",
            element: <CanceledGiftHistoryList />,
          },
        ],
      },
      {
        path: "servicing",
        element: <Servicing />,
        children: [
          {
            index: true,
            element: <ServiceList />,
          },
          {
            path: "service-history",
            element: <HistoryService />,
          },
        ],
      },
      {
        path: "time",
        element: <TimeList />,
      },
      {
        path: "zone",
        element: <ZoneList />,
      },
      {
        path: "time-fix",
        element: <TimeFixList />,
      },
      {
        path: "user",
        element: <UserList />,
      },
      {
        path: "admin",
        element: <AdminList />,
      },
      {
        path: "promotion",
        element: <PromotionList />,
      },
      {
        path: "report",
        element: <ReportList />,
      },
      {
        path: "auth-log",
        element: <AuthLogList />,
      },
      {
        path: "branch",
        element: <BranchList />,
      },
      {
        path: "profile",
        element: <UpdateProfile />,
      },
      {
        path: "employee",
        element: <EmployeeList />,
      },
      {
        path: "change-password",
        element: <ChangePassword />,
      },
      {
        path: "service-detail/:id",
        element: <DetailService />,
      },
      {
        path: "promotion-detail/:id",
        element: <DetailPromotion />,
      },
      {
        path: "time-detail/:id",
        element: <TimeDetail />,
      },
      {
        path: "zone-detail/:id",
        element: <ZoneDetail />,
      },
      {
        path: "time-fix-detail/:id",
        element: <TimeFixDerail />,
      },
      {
        path: "branch-detail/:id",
        element: <DetailBranch />,
      },
      {
        path: "employee-detail/:id",
        element: <DetailEmployee />,
      },
      {
        path: "gift-detail/:id",
        element: <DetailGift />,
      },
      {
        path: "admin-detail/:id",
        element: <DetailAdmin />,
      },
      {
        path: "car-detail/:id",
        element: <DetailCar />,
      },
      {
        path: "gift-history-detail/:id",
        element: <DetailGiftHistory />,
      },
      {
        path: "user-detail/:id",
        element: <DetailUser />,
      },
      {
        path: "card",
        element: <CardList />
      },
      {
        path: "card-detail/:id",
        element: <CardDetail />
      },
      {
        path: "store",
        element: <StoreList />,
      },
      {
        path: "transaction",
        element: <Transaction />,
        children: [
          {
            index: true,
            element: <StoreTransactionList />,
          },
          {
            path: "fix",
            element: <FixTransactionList />,
          },
          {
            path: "workshop",
            element: <WorkshopTransactionList />,
          },
        ],
      },

      {
        path: "setting",
        element: <Setting />,
      },
      {
        path: "store-detail/:id",
        element: <DetailStore />,
      },
      {
        path: "product-detail/:id",
        element: <ProductDetail />,
      },
      {
        path: "transaction-detail/:id",
        element: <DetailTransaction />,
      },
      {
        path: "transaction-workshop-detail/:id",
        element: <WorkshopTransactionFixDetail />,
      },
      {
        path: "transaction-fix-detail/:id",
        element: <FixTransactionDetail />,
      },
    ],
  },
]);

const Router = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default Router;
