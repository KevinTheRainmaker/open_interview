[![GitHub stars](https://img.shields.io/github/stars/KevinTheRainmaker/open_interview?style=social)](https://github.com/KevinTheRainmaker/open_interview/stargazers)
![License](https://img.shields.io/github/license/KevinTheRainmaker/open_interview)

# Open Interview - AI-powered voice interviewer for hiring 💼

Open Interview는 **기업별 중요 포인트 + JD 링크**를 반영해 면접 질문을 생성하고, Retell 기반 **음성 인터뷰**와 OpenRouter 기반 **분석/인사이트**를 제공하는 오픈소스 플랫폼입니다.

![Screenshot](public/readme-screenshot.png)

## Key Features

- **🎯 Interview Creation:** JD 링크와 기업별 중요 포인트를 반영해 맞춤 질문 생성
- **🔗 One-Click Sharing:** 인터뷰 링크를 즉시 생성/공유
- **🎙️ AI Voice Interviews:** Retell 기반 음성 인터뷰 진행
- **📊 Smart Analysis:** OpenRouter 기반 응답 분석/인사이트 생성
- **🇰🇷 한국어 지원:** 질문/분석 결과를 한국어로 출력 가능
- **🔊 TTS Preview:** ElevenLabs로 면접관 프리뷰 음성 합성
- **🧪 Demo Mode:** 로그인 없이 더미 데이터로 UI/흐름 확인

### 한국어 & 기업별 중요 포인트 반영
- 인터뷰 생성 시 **언어 선택(한국어/영어)** 가능
- 기업별로 저장되는 **중요 포인트 텍스트** + **JD 링크** → 질문 생성에 반영

## Initial Setup

1. Clone the project.

```bash
git clone https://github.com/KevinTheRainmaker/open_interview.git
```

2. Copy the existing environment template file

```bash
cp .env.example .env
```

## Clerk Setup ([Clerk](https://clerk.com/))

로그인을 사용하는 경우 Clerk 설정이 필요합니다. (데모 모드에서는 생략 가능)

1. [Clerk 대시보드](https://dashboard.clerk.com/)에서 앱 생성
2. `.env`에 `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` 입력
3. Organization 기능 활성화 후 조직 생성

## Database Setup ([Supabase](https://supabase.com/))

Supabase를 통해 인터뷰/응답/기업 포인트를 저장합니다.

1. 프로젝트 생성 후 SQL Editor에서 `supabase_schema.sql` 실행
2. `.env`에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 입력

### 추가 테이블/컬럼
- `company_focus` 테이블 (기업별 중요 포인트 저장)
- `interview` 테이블에 `company_name`, `company_focus_points`, `jd_url`, `language` 컬럼 추가

## Retell AI Setup ([Retell AI](https://retell.ai/))

Retell AI는 음성 통화/녹음을 담당합니다.

1. [Retell AI Dashboard](https://dashboard.retellai.com/apiKey)에서 API Key 생성
2. `.env`에 `RETELL_API_KEY` 입력

## Add OpenRouter API Key

질문 생성/분석/인사이트는 OpenRouter를 사용합니다.

1. [OpenRouter](https://openrouter.ai/)에서 API Key 생성
2. `.env`에 `OPENROUTER_API_KEY` 입력
3. `OPENROUTER_MODEL` 설정 (예: `openai/gpt-4o-mini`)

## ElevenLabs TTS

면접관 프리뷰 음성 합성에 ElevenLabs를 사용합니다.

1. [ElevenLabs](https://elevenlabs.io/)에서 API Key 생성
2. `.env`에 `ELEVENLABS_API_KEY` 입력
3. `ELEVENLABS_VOICE_ID` 설정 (옵션: `ELEVENLABS_MODEL_ID`)

## Demo Mode (no login)

로그인 없이 UI를 확인하려면 아래 플래그를 사용하세요.

```
NEXT_PUBLIC_DEMO_MODE=true
```

## Getting Started locally

```bash
yarn
```

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Self Hosting

Vercel 배포를 권장합니다.

## Contributing

PR 환영합니다. 구조 변경 시 README 업데이트도 함께 부탁드립니다.

## Show Your Support 🌟

유용했다면 별 한 번 부탁드립니다!

## Products built on top of Open Interview 🚀

아직 공개된 사례가 없습니다. (추가되면 업데이트)

## Contact

문의: `kevin@open-interview.ai` (예시)

## License

MIT License
