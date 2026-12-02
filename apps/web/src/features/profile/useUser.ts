import { type PublicUser } from "@app/shared";
import { useOutletContext } from "react-router";

export const useUser = () => useOutletContext<PublicUser>();
