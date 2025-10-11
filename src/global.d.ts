declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '@/index.css';
declare module '../index.css';
