/** @type {import('tailwindcss').Config} */
// Tailwind CSS 설정 파일
module.exports = {
  // 클래스를 검색할 파일 경로
  content: ["./index.html", "./js/**/*.js"],
  // 클래스(.dark) 기반 다크 모드 사용
  darkMode: "class",
  theme: {
    extend: {
      // 색상은 src/input.css의 CSS 변수(RGB 채널)를 참조한다.
      // 덕분에 bg-fg/10 같은 투명도 조합이 다크/라이트 양쪽에서 동작한다.
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        fg: "rgb(var(--c-fg) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          "Pretendard",
          '"Apple SD Gothic Neo"',
          '"Malgun Gothic"',
          "sans-serif",
        ],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
