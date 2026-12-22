import { MdOutlineAccountCircle } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { IoColorPaletteOutline } from "react-icons/io5";
import AccountSection from "../components/AccountSection";
import GeneralSection from "../components/GeneralSection";
import ThemeSection from "../components/ThemeSection";

export const settingTabs = [
    {key: "account", label: "Account", icon: MdOutlineAccountCircle, section: AccountSection},
    {key: "general", label: "General", icon: IoSettingsOutline, section: GeneralSection},
    {key: "theme", label: "Theme", icon: IoColorPaletteOutline, section: ThemeSection}
]