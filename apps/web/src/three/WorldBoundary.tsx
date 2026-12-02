import { Component, type ReactNode } from "react";
import { useUi } from "../store/ui.store";
import { LiteMap } from "./lite/LiteMap";

export class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    useUi.getState().setLite(true, false);
  }
  render() {
    return this.state.failed ? <LiteMap /> : this.props.children;
  }
}
