// src/styles.d.ts
declare module '*.module.scss' {
  const classes: { [key: string]: string }
  export default classes
}

declare module '*.scss' // Optional: for global SCSS files
