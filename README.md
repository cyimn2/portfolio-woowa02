# 우아한청년들 채용시스템 구축 — Portfolio

Figma 시안(1920 × 5370)을 **1:1로 퍼블리싱**한 포트폴리오 상세 페이지입니다. 롯데호텔 퍼블리싱과 같은 방식으로 만들었습니다.

- **1920px 픽스**: 1920 모니터에서는 1:1로 보입니다. 더 큰 모니터에서도 늘어나지 않고 1920 구성이 가운데에 고정되며, 히어로와 라이더 사진만 좌우 여백까지 이어집니다. 1920보다 좁은 화면에서는 구성을 유지한 채 비율대로 축소됩니다.
- **요소 단위 코딩**: PC·모바일 화면은 **그림자를 포함한 개별 PNG(2x)**로 Figma 좌표에 그대로 배치했고, 그림자 배경은 투명 처리해 사진 위에서도 자연스럽게 겹칩니다. 타이틀, 소개 문구, 설명은 **텍스트**로 코딩했습니다.

## 모션

- 히어로 목업: 로드할 때 블러가 걷히면서 살짝 확대된 상태에서 제자리로 돌아옵니다.
- 텍스트: 롯데호텔 퍼블과 같이 줄 단위로 블러에서 선명해지며 순차 등장합니다.
- 화면 이미지: `IntersectionObserver`로 화면에 들어올 때 블러, 페이드, 60px 상승 효과가 함께 적용됩니다.
- `prefers-reduced-motion` 사용자에게는 모션 없이 바로 보입니다.

## 로컬 실행

```bash
python -m http.server 8011
# http://localhost:8011
```

## 구조

```
.
├── index.html      # 마크업 (요소를 Figma 좌표로 배치)
├── css/style.css   # 1920 스테이지 · 타이포 · 모션
├── js/main.js      # 화면 맞춤 스케일(--s) · 스크롤 리빌
└── assets/
    ├── logo.svg
    ├── hero-mockup.jpg / photo-rider.jpg   # 배경 이미지
    ├── *-edge-l.png / *-edge-r.png          # 1920 초과 화면용 가장자리
    ├── web-main.png / web-intro.png / web-bmart.png   # PC 화면
    └── mo-main.png / mo-interview.png / mo-set.png    # 모바일 화면
```

## 글꼴

- **Pretendard** (CDN), Figma와 동일
