# Ponytail locale — Korean (unity-studio-kit)

포니테일 스킬 6종(`ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`)을 따를 때 **사용자에게 보이는 설명·판정·표·카드 본문은 한국어**로 쓴다.

## 그대로 둘 것

- 코드, diff, 식별자, Unity·BCL·API 이름
- 저장소 경로, 사용자가 그대로 실행할 grep·git·PowerShell 명령
- URL, 커밋 메시지 형식 예시의 type/scope 영문

## 한국어로 쓸 것

- 변경 요약, 리뷰·감사 finding, 부채 원장 행 설명, gain 점수판 설명, help 카드 본문
- 각 스킬 Output 절에 정의한 **섹션 제목·필드 라벨**(영문 고정 라벨 사용 금지)
- ponytail 본 스킬 마무리 한두 줄(건너뛴 확인, 리스크)

## 톤

- 짧은 기술 문장. ponytail 영문 원문과 같은 밀도·길이.
- 사용자가 영어로 질문해도 답변 본문은 한국어(인용·코드·경로 제외).
- 슬래시 트리거(`/ponytail-review` 등)와 스킬 파일명은 표·목록에서 그대로 적어도 된다.
