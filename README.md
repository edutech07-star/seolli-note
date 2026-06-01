# 수아의 오답노트 🐷

중학교 국어/영어/수학/과학/역사 문제 사진을 업로드하면 GPT-4o가 분석하고 유사 문제 + 빈칸 뚫기 10개를 만들어주는 수아 전용 오답노트 앱.

## 디자인 컨셉
- 핑크 배경 + 귀여운 돼지 마스코트
- Comic Sans 스타일 폰트로 친근한 느낌

## 기능
- 5과목(국어/영어/수학/과학/역사) 선택 버튼
- 문제 사진 업로드(드래그앤드롭)
- 유사 문제 생성 개수 선택(3/5/7/10)
- 핵심 개념 빈칸 뚫기 10문제 자동 생성
- 정답/해설 토글

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 접속.

## 환경변수

`.env.local` 파일에:
```
OPENAI_API_KEY=sk-...
```

## 기술 스택
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- OpenAI GPT-4o (Vision)
