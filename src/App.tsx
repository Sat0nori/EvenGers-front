import RegisterPage from "@pages/authentification/RegisterPage"
import { Routes, Route } from "react-router-dom"
import AdminPage from "@pages/admin/AdminPage"
import MemberProfileCreate from "@pages/member/MemberProfileCreate"
import PresetCreate from "@pages/preset/PresetCreate"
import RoleCreate from "./pages/role/RoleCreate"
import AssociationCreate from "./pages/association/AssociationCreate"
import AbilityCreate from "./pages/ability/AbilityCreate"
import TypeCreate from "./pages/type/TypeCreate"
import LoginPage from "@pages/authentification/LoginPage"
import ProtectedNavBarComponent from "@components/ProtectedNavBarComponent"
import MemberList from "@pages/member/MemberList"
import EventCreate from "@pages/event/EventCreate"
import MemberProfile from "@pages/member/MemberProfile"
import Home from "@pages/event/Home"
import PresetEdit from "@pages/preset/PresetEdit"
import EventAbilities from "@pages/event/EventTask"
import ShowEvent from "@pages/event/ShowEvent"
import TypeEdit from "@pages/type/TypeEdit"
import MemberEdit from "@pages/member/MemberEdit"
import RoleEdit from "@pages/role/RoleEdit"
import CreateNewPassword from "@pages/authentification/CreateNewPassword"
import ForgottenPassword from "@pages/authentification/ForgottenPassword"
import ResetPassword from "@pages/authentification/ResetPassword"
import MemberAbilitiesEdit from "@pages/member/MemberAbilitiesEdit"
import AssociationEdit from "@pages/association/AssociationEdit"
import MyEvent from "@pages/event/MyEvent"
import AbilityEdit from "@pages/ability/AbilityEdit"
import EventNotification from "@pages/event/EventNotification"
import EventEdit from "@pages/event/EventEdit"
import WhoAreWe from "@pages/authentification/WhoAreWe"
import EventTaskEdit from "@pages/event/EventTaskEdit"

function App() {
  return (
    <Routes>
      {/* Authentification */}
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/password/new" element={<CreateNewPassword />} />
      <Route path="/password/forgotten" element={<ForgottenPassword />} />
      <Route path="/password/reset" element={<ResetPassword />} />
      <Route path="/about" element={<WhoAreWe />} />
      {/* NavBars */}
      <Route element={<ProtectedNavBarComponent />}>
        {/* Home */}
        <Route index element={<Home />} />

        {/* Events */}
        <Route path="/event/create" element={<EventCreate />} />
        <Route path="/event/:id/create/task" element={<EventAbilities />} />
        <Route path="/event/:id" element={<ShowEvent />} />
        <Route path="/event/:id/edit" element={<EventEdit />} />
        <Route path="/event/:id/edit/task" element={<EventTaskEdit />} />
        <Route path="/myEvents" element={<MyEvent />} />
        <Route path="/event/:id/notification" element={<EventNotification />} />

        {/* Members */}
        <Route path="/members" element={<MemberList />} />
        <Route path="/member/:id" element={<MemberProfile />} />
        <Route path="/member/:id/edit" element={<MemberEdit />} />
        <Route path="/member/:id/abilities" element={<MemberAbilitiesEdit />} />
        <Route path="/member/profile/create" element={<MemberProfileCreate />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/preset/create" element={<PresetCreate />} />
        <Route path="/admin/preset/:id/edit" element={<PresetEdit />} />
        <Route path="/admin/role/create" element={<RoleCreate />} />
        <Route path="/admin/role/:id/edit" element={<RoleEdit />} />
        <Route path="/admin/association/create" element={<AssociationCreate />} />
        <Route path="/admin/association/:id/edit" element={<AssociationEdit />} />
        <Route path="/admin/ability/create" element={<AbilityCreate />} />
        <Route path="/admin/ability/:id/edit" element={<AbilityEdit />} />
        <Route path="/admin/type/create" element={<TypeCreate />} />
        <Route path="/admin/type/:id/edit" element={<TypeEdit />} />
      </Route>
    </Routes>
  )
}
export default App
