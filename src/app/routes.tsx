import { createBrowserRouter } from "react-router";
import LoadingScreen from "./pages/LoadingScreen";
import WelcomeScreen from "./pages/WelcomeScreen";
import LoginScreen from "./pages/LoginScreen";
import SignupScreen from "./pages/SignupScreen";
import HomePage from "./pages/HomePage";
import SearchRide from "./pages/SearchRide";
import DriverFound from "./pages/DriverFound";
import TrackingScreen from "./pages/TrackingScreen";
import HistoryScreen from "./pages/HistoryScreen";
import SettingsScreen from "./pages/SettingsScreen";
import ProfileScreen from "./pages/ProfileScreen";
import DriverRulesScreen from "./pages/DriverRulesScreen";
import DriverSignupScreen from "./pages/DriverSignupScreen";
import BecomeDriverScreen from "./pages/BecomeDriverScreen";
import AdminScreen from "./pages/AdminScreen";
import RatingScreen from "./pages/RatingScreen";
import SupportScreen from "./pages/SupportScreen";
import NotificationsScreen from "./pages/NotificationsScreen";
import PaymentScreen from "./pages/PaymentScreen";
import InformationsScreen from "./pages/InformationsScreen";
import AppSettingsScreen from "./pages/AppSettingsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoadingScreen,
  },
  {
    path: "/welcome",
    Component: WelcomeScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/signup",
    Component: SignupScreen,
  },
  {
    path: "/home",
    Component: HomePage,
  },
  {
    path: "/search",
    Component: SearchRide,
  },
  {
    path: "/driver-found",
    Component: DriverFound,
  },
  {
    path: "/tracking",
    Component: TrackingScreen,
  },
  {
    path: "/history",
    Component: HistoryScreen,
  },
  {
    path: "/settings",
    Component: SettingsScreen,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
  },
  {
    path: "/edit-profile",
    Component: ProfileScreen,
  },
  {
    path: "/driver-rules",
    Component: DriverRulesScreen,
  },
  {
    path: "/driver-signup",
    Component: DriverSignupScreen,
  },
  {
    path: "/become-driver",
    Component: BecomeDriverScreen,
  },
  {
    path: "/admin",
    Component: AdminScreen,
  },
  {
    path: "/rating",
    Component: RatingScreen,
  },
  {
    path: "/support",
    Component: SupportScreen,
  },
  {
    path: "/notifications",
    Component: NotificationsScreen,
  },
  {
    path: "/payment",
    Component: PaymentScreen,
  },
  {
    path: "/informations",
    Component: InformationsScreen,
  },
  {
    path: "/app-settings",
    Component: AppSettingsScreen,
  },
]);
