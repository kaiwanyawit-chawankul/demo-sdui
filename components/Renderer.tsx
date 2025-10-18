import React from "react";
import { ComponentRegistry } from "./ComponentRegistry";
import { UIComponent } from "../utils/api";

interface RendererProps {
  components: UIComponent[];
  onAction: (action?: string, target?: string) => void;
}

export const Renderer: React.FC<RendererProps> = ({
  components,
  onAction,
}) => {
  return (
    <>
      {components.map((c, i) => {
        const Component = ComponentRegistry[c.type];
        if (!Component) return null;

        const props = {
          ...c,
          onPress: () => {
            if (c.action === "navigate") onAction(c.action, c.target);
          },
        };

        return <Component key={i} {...props} />;
      })}
    </>
  );
};
