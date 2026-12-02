import { STREAMS } from "@app/shared";
import { useParams } from "react-router";

export const useStream = () => {
  const { stream } = useParams();
  return STREAMS.find((s) => s.slug === stream);
};
