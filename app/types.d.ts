/// <reference types="react" />
/// <reference types="react-dom" />

declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "framer-motion" {
  export * from "framer-motion/dist/framer-motion"
}
