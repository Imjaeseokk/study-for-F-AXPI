window.CURRICULUM = {
  "parts": [
    {
      "name": "UI/UX & HCI Fundamentals",
      "goal": "사용자 업무를 분석하고 사용성 문제를 근거로 판단한다.",
      "chapters": [
        {
          "id": "1.1",
          "name": "HCI와 사용자 중심 설계",
          "priority": "핵심",
          "hours": 2,
          "refs": [
            1,
            23,
            24
          ],
          "practice": "기존 서비스 화면 한 개에서 사용자 목표와 실행·평가 간극을 기록한다.",
          "topics": [
            {
              "id": "1.1.1",
              "title": "HCI와 mental model",
              "detail": "사용자가 예상하는 시스템과 실제 동작 간 차이를 분석한다.",
              "keywords": [
                "HCI",
                "mental model",
                "conceptual model",
                "gulf of execution",
                "gulf of evaluation"
              ],
              "questions": [
                "사용자가 예상하는 버튼 동작은 무엇인가?",
                "결과가 성공했음을 어떻게 알 수 있는가?"
              ]
            },
            {
              "id": "1.1.2",
              "title": "사용자 중심 설계",
              "detail": "업무 목표와 기능 요구를 분리하고 반복 설계의 필요성을 이해한다.",
              "keywords": [
                "UCD",
                "design thinking",
                "usability",
                "utility"
              ],
              "questions": [
                "사용자가 원하는 기능과 해결할 문제는 어떻게 다른가?",
                "사용성과 유용성은 어떻게 구분하는가?"
              ]
            }
          ]
        },
        {
          "id": "1.2",
          "name": "사용자 연구와 업무 분석",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            23,
            24,
            2,
            26
          ],
          "practice": "현업 분석 업무의 as-is/to-be 흐름과 인터뷰 질문 5개를 작성한다.",
          "topics": [
            {
              "id": "1.2.1",
              "title": "사용자 연구",
              "detail": "관찰·인터뷰로 실제 행동과 요구를 구분하고 편향을 줄인다.",
              "keywords": [
                "contextual inquiry",
                "interview",
                "persona",
                "JTBD"
              ],
              "questions": [
                "어떤 질문이 유도 질문인가?",
                "요청 기능이 실제 업무 병목을 해결하는가?"
              ]
            },
            {
              "id": "1.2.2",
              "title": "Task analysis",
              "detail": "작업을 목표·행동·결정으로 분해하고 예외 흐름을 포함한다.",
              "keywords": [
                "task flow",
                "journey map",
                "pain point",
                "happy path"
              ],
              "questions": [
                "실패나 재작업은 어디에서 발생하는가?",
                "자동화가 오히려 방해되는 지점은?"
              ]
            }
          ]
        },
        {
          "id": "1.3",
          "name": "인지 심리학과 인터랙션",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            1,
            8,
            23
          ],
          "practice": "필터와 버튼 배치를 인지 부담 관점으로 재설계한다.",
          "topics": [
            {
              "id": "1.3.1",
              "title": "인지와 시각 지각",
              "detail": "작업 기억, 선택 부담, 시각적 그룹화 원리를 맥락에 맞게 적용한다.",
              "keywords": [
                "cognitive load",
                "recognition vs recall",
                "Hick-Hyman law",
                "Gestalt"
              ],
              "questions": [
                "선택지가 많으면 언제 문제가 되는가?",
                "그룹화가 잘못된 관계를 암시하지 않는가?"
              ]
            },
            {
              "id": "1.3.2",
              "title": "행동과 피드백",
              "detail": "조작 가능한 단서와 행동 결과를 일치시키고 오류를 예방한다.",
              "keywords": [
                "affordance",
                "signifier",
                "mapping",
                "Fitts law",
                "feedback"
              ],
              "questions": [
                "왜 아이콘만으로는 동작이 불명확한가?",
                "되돌릴 수 있는 작업과 없는 작업의 확인 방식은?"
              ]
            }
          ]
        },
        {
          "id": "1.4",
          "name": "정보 구조와 탐색",
          "priority": "핵심",
          "hours": 2,
          "refs": [
            2,
            7,
            39
          ],
          "practice": "플랫폼 메뉴와 분석 상세 화면의 sitemap을 그린다.",
          "topics": [
            {
              "id": "1.4.1",
              "title": "정보 분류",
              "detail": "사용자 언어로 기능과 콘텐츠를 분류한다.",
              "keywords": [
                "taxonomy",
                "card sorting",
                "hierarchy",
                "labeling"
              ],
              "questions": [
                "공정 기준 분류와 분석 목적 기준 분류 중 어느 쪽이 적합한가?",
                "동일 항목의 중복 노출은 언제 필요한가?"
              ]
            },
            {
              "id": "1.4.2",
              "title": "탐색 설계",
              "detail": "전역 메뉴, 로컬 메뉴, 검색, breadcrumb의 역할을 구분한다.",
              "keywords": [
                "navigation",
                "findability",
                "tree testing",
                "progressive disclosure"
              ],
              "questions": [
                "현재 위치와 다음 행동이 명확한가?",
                "상세 페이지에서 원래 조건으로 복귀할 수 있는가?"
              ]
            }
          ]
        },
        {
          "id": "1.5",
          "name": "사용성·접근성 평가",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            7,
            11,
            23,
            36
          ],
          "practice": "기존 화면을 휴리스틱과 키보드 조작으로 평가하고 심각도를 매긴다.",
          "topics": [
            {
              "id": "1.5.1",
              "title": "휴리스틱 평가",
              "detail": "일관성·상태 가시성·오류 예방 등 기준으로 문제를 검토한다.",
              "keywords": [
                "Nielsen heuristics",
                "severity",
                "usability testing"
              ],
              "questions": [
                "전문가 평가와 실제 사용자 테스트의 차이는?",
                "문제의 빈도와 영향도를 어떻게 기록하는가?"
              ]
            },
            {
              "id": "1.5.2",
              "title": "접근성",
              "detail": "색상 외 단서, 키보드 탐색, 초점, 화면 읽기 지원을 설계한다.",
              "keywords": [
                "WCAG",
                "contrast",
                "focus",
                "accessible name",
                "semantic HTML"
              ],
              "questions": [
                "색각 이상 사용자도 불량을 식별할 수 있는가?",
                "키보드만으로 필터를 쓸 수 있는가?"
              ]
            }
          ]
        },
        {
          "id": "1.6",
          "name": "프로토타입과 검증",
          "priority": "핵심",
          "hours": 2,
          "refs": [
            23,
            24,
            26
          ],
          "practice": "종이 또는 HTML wireframe을 만들고 동료에게 대표 task를 수행하게 한다.",
          "topics": [
            {
              "id": "1.6.1",
              "title": "프로토타입",
              "detail": "검증 목적에 맞춰 충실도를 선택하고 상태·예외를 표현한다.",
              "keywords": [
                "wireframe",
                "low fidelity",
                "high fidelity",
                "prototype"
              ],
              "questions": [
                "어떤 가설은 코드 없이 검증할 수 있는가?",
                "빈 상태와 오류를 언제 설계하는가?"
              ]
            },
            {
              "id": "1.6.2",
              "title": "사용성 측정",
              "detail": "작업 성공 여부, 시간, 오류, 정성 의견으로 개선을 반복한다.",
              "keywords": [
                "task success",
                "time on task",
                "think aloud",
                "SUS"
              ],
              "questions": [
                "선호도와 실제 성능이 충돌하면?",
                "소수 사용자 결과를 어떻게 해석하는가?"
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Web Design & Data Visualization",
      "goal": "고밀도 엔지니어링 화면과 AI 대화 UI를 설계한다.",
      "chapters": [
        {
          "id": "2.1",
          "name": "시각적 계층과 레이아웃",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            3,
            33,
            36
          ],
          "practice": "기존 화면을 4/8px spacing과 grid로 재구성한다.",
          "topics": [
            {
              "id": "2.1.1",
              "title": "Visual hierarchy",
              "detail": "크기, 대비, 위치, 여백으로 정보의 중요도를 표현한다.",
              "keywords": [
                "hierarchy",
                "contrast",
                "alignment",
                "proximity",
                "whitespace"
              ],
              "questions": [
                "첫 시선이 실제 핵심 정보에 가는가?",
                "강조 요소가 과도하지 않은가?"
              ]
            },
            {
              "id": "2.1.2",
              "title": "Layout",
              "detail": "고정·유동 영역을 분리하고 화면 폭에 따른 우선순위를 정한다.",
              "keywords": [
                "grid",
                "flex",
                "breakpoint",
                "responsive",
                "density"
              ],
              "questions": [
                "모바일에서 표를 어떻게 다룰 것인가?",
                "넓은 모니터에서 지나치게 긴 줄을 막는 방법은?"
              ]
            }
          ]
        },
        {
          "id": "2.2",
          "name": "타이포그래피와 색상",
          "priority": "핵심",
          "hours": 2,
          "refs": [
            3,
            11,
            33
          ],
          "practice": "제목/본문/수치/상태 색상 토큰을 정의한다.",
          "topics": [
            {
              "id": "2.2.1",
              "title": "Typography",
              "detail": "텍스트 계층, 행간, 읽기 폭과 숫자 정렬을 설계한다.",
              "keywords": [
                "type scale",
                "line height",
                "font weight",
                "tabular numerals"
              ],
              "questions": [
                "수치 비교가 쉬운 글꼴 속성은?",
                "한글과 영문 혼용 시 가독성을 어떻게 유지하는가?"
              ]
            },
            {
              "id": "2.2.2",
              "title": "Color system",
              "detail": "브랜드 색과 의미 색을 구분하고 대비를 검사한다.",
              "keywords": [
                "semantic color",
                "neutral palette",
                "contrast ratio",
                "dark theme"
              ],
              "questions": [
                "빨간색 없이 이상 상태를 표현할 수 있는가?",
                "다크 모드에서 상태 색은 어떻게 검증하는가?"
              ]
            }
          ]
        },
        {
          "id": "2.3",
          "name": "컴포넌트와 디자인 시스템",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            33,
            36,
            11
          ],
          "practice": "필터·표·버튼의 상태 및 재사용 규칙을 문서화한다.",
          "topics": [
            {
              "id": "2.3.1",
              "title": "UI components",
              "detail": "각 컨트롤의 용도와 선택 기준을 익힌다.",
              "keywords": [
                "button",
                "select",
                "checkbox",
                "modal",
                "table",
                "tooltip"
              ],
              "questions": [
                "모달과 인라인 편집 중 어느 것이 적절한가?",
                "파괴적 행동을 어떻게 구분하는가?"
              ]
            },
            {
              "id": "2.3.2",
              "title": "Design system",
              "detail": "토큰과 컴포넌트의 변형 및 상태를 일관되게 관리한다.",
              "keywords": [
                "design token",
                "variant",
                "component",
                "empty",
                "loading",
                "error"
              ],
              "questions": [
                "새 컴포넌트가 정말 필요한가?",
                "비활성 상태의 이유를 어떻게 전달하는가?"
              ]
            }
          ]
        },
        {
          "id": "2.4",
          "name": "데이터 시각화 원리",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            4,
            43,
            33
          ],
          "practice": "실측-예측 산점도, 시계열, 분포 차트를 각각 설계한다.",
          "topics": [
            {
              "id": "2.4.1",
              "title": "Chart selection",
              "detail": "데이터의 비교·분포·관계·시간이라는 분석 목적에 맞는 인코딩을 선택한다.",
              "keywords": [
                "scatter",
                "histogram",
                "box plot",
                "line",
                "heatmap",
                "visual encoding"
              ],
              "questions": [
                "R²만으로 모델을 비교하면 무엇을 놓치는가?",
                "이중 축은 언제 오해를 유발하는가?"
              ]
            },
            {
              "id": "2.4.2",
              "title": "정확성과 불확실성",
              "detail": "축, 단위, 표본수, 결측, 예측 불확실성을 명확히 나타낸다.",
              "keywords": [
                "axis scale",
                "uncertainty",
                "missingness",
                "sample size",
                "color scale"
              ],
              "questions": [
                "결측을 0으로 표시하면 어떤 오류가 생기는가?",
                "불확실성과 이상치를 구분할 수 있는가?"
              ]
            }
          ]
        },
        {
          "id": "2.5",
          "name": "Analytical dashboard",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            4,
            33,
            43
          ],
          "practice": "wafer 분석 화면의 overview→detail 흐름을 설계한다.",
          "topics": [
            {
              "id": "2.5.1",
              "title": "정보 밀도와 탐색",
              "detail": "요약과 상세를 분리하고 필터 및 교차 탐색을 제공한다.",
              "keywords": [
                "KPI",
                "drill-down",
                "cross-filter",
                "data table",
                "overview"
              ],
              "questions": [
                "사용자가 첫 화면에서 결정할 것은?",
                "필터가 어떤 차트에 적용되는지 명확한가?"
              ]
            },
            {
              "id": "2.5.2",
              "title": "ML 결과 전달",
              "detail": "실측·예측·screening 실패·데이터 최신성을 구분한다.",
              "keywords": [
                "prediction",
                "ground truth",
                "freshness",
                "model version",
                "provenance"
              ],
              "questions": [
                "미추론과 정상 예측을 어떻게 구별하는가?",
                "모델 버전과 데이터 기간을 어디에 표시하는가?"
              ]
            }
          ]
        },
        {
          "id": "2.6",
          "name": "Conversational & AI UX",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            31,
            32,
            37
          ],
          "practice": "채팅의 실행 중·부분 실패·출처·취소 상태를 wireframe으로 만든다.",
          "topics": [
            {
              "id": "2.6.1",
              "title": "대화 인터랙션",
              "detail": "입력, 스트리밍, 실행 도구 상태, 재시도와 취소를 설계한다.",
              "keywords": [
                "streaming",
                "tool status",
                "cancellation",
                "retry",
                "artifact"
              ],
              "questions": [
                "응답 중 사용자가 할 수 있는 행동은?",
                "도구 실패와 생성 실패를 어떻게 구분하는가?"
              ]
            },
            {
              "id": "2.6.2",
              "title": "신뢰와 사용자 제어",
              "detail": "AI의 능력 범위, 근거, 불확실성 및 정정 방법을 표시한다.",
              "keywords": [
                "calibrated trust",
                "citation",
                "human oversight",
                "correction"
              ],
              "questions": [
                "출처가 있다는 것이 답변의 정확성을 보장하는가?",
                "실행 전 확인이 필요한 도구는 무엇인가?"
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Web Engineering Fundamentals",
      "goal": "요청부터 화면 렌더링까지 추적하고 장애 계층을 구분한다.",
      "chapters": [
        {
          "id": "3.1",
          "name": "웹 아키텍처와 HTTP",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            9,
            10,
            25,
            40
          ],
          "practice": "브라우저 Network 탭에서 한 API 요청의 전 과정을 기록한다.",
          "topics": [
            {
              "id": "3.1.1",
              "title": "Client-server",
              "detail": "브라우저, DNS, TLS, reverse proxy, 앱 서버 관계를 이해한다.",
              "keywords": [
                "DNS",
                "TLS",
                "origin",
                "reverse proxy",
                "client-server"
              ],
              "questions": [
                "URL 입력부터 화면 표시까지 어떤 과정이 있는가?",
                "502와 504는 어느 계층에서 발생할 수 있는가?"
              ]
            },
            {
              "id": "3.1.2",
              "title": "HTTP semantics",
              "detail": "요청 메서드·상태 코드·헤더·캐시 의미를 파악한다.",
              "keywords": [
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "status code",
                "cache",
                "idempotency"
              ],
              "questions": [
                "GET과 POST의 의미상 차이는?",
                "타임아웃 후 재시도는 언제 안전한가?"
              ]
            }
          ]
        },
        {
          "id": "3.2",
          "name": "브라우저와 렌더링",
          "priority": "핵심",
          "hours": 2,
          "refs": [
            9,
            21,
            40
          ],
          "practice": "DOM 요소 및 스타일을 DevTools에서 변경해 본다.",
          "topics": [
            {
              "id": "3.2.1",
              "title": "렌더링 과정",
              "detail": "HTML과 CSS가 DOM/CSSOM을 거쳐 표시되는 과정을 이해한다.",
              "keywords": [
                "DOM",
                "CSSOM",
                "layout",
                "paint",
                "event loop"
              ],
              "questions": [
                "DOM과 화면 픽셀은 어떻게 다른가?",
                "큰 작업이 UI를 멈추게 하는 이유는?"
              ]
            },
            {
              "id": "3.2.2",
              "title": "브라우저 저장소",
              "detail": "브라우저 저장 방식과 서버 세션을 구분한다.",
              "keywords": [
                "cookie",
                "localStorage",
                "sessionStorage",
                "IndexedDB"
              ],
              "questions": [
                "localStorage에 인증 토큰을 저장할 때 위험은?",
                "새 탭과 새 기기의 데이터는 공유되는가?"
              ]
            }
          ]
        },
        {
          "id": "3.3",
          "name": "API 계약과 데이터 흐름",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            14,
            15,
            41
          ],
          "practice": "가상 VM 조회 API의 요청·응답·오류 스키마를 설계한다.",
          "topics": [
            {
              "id": "3.3.1",
              "title": "API design",
              "detail": "리소스, 스키마, validation 및 호환성 규칙을 정의한다.",
              "keywords": [
                "REST",
                "JSON",
                "OpenAPI",
                "pagination",
                "versioning"
              ],
              "questions": [
                "필터가 많으면 API를 어떻게 설계하는가?",
                "응답 필드 변경의 영향은?"
              ]
            },
            {
              "id": "3.3.2",
              "title": "State ownership",
              "detail": "UI state, server state, persistent state를 분리한다.",
              "keywords": [
                "server state",
                "cache invalidation",
                "session",
                "source of truth"
              ],
              "questions": [
                "필터와 조회 결과는 각각 어디에 보관하는가?",
                "오래된 데이터를 어떻게 표시하는가?"
              ]
            }
          ]
        },
        {
          "id": "3.4",
          "name": "비동기 통신과 장시간 작업",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            10,
            45,
            46,
            21
          ],
          "practice": "Airflow 작업 상태 조회와 LLM 스트리밍의 흐름을 비교한다.",
          "topics": [
            {
              "id": "3.4.1",
              "title": "비동기 처리",
              "detail": "동시성과 병렬성, polling과 job 상태를 구분한다.",
              "keywords": [
                "Promise",
                "async/await",
                "polling",
                "background job",
                "timeout"
              ],
              "questions": [
                "HTTP 요청을 장시간 유지하지 않고 학습 결과를 받으려면?",
                "중복 요청을 어떻게 막는가?"
              ]
            },
            {
              "id": "3.4.2",
              "title": "Streaming",
              "detail": "SSE와 WebSocket의 방향성, 연결 종료와 재연결을 이해한다.",
              "keywords": [
                "SSE",
                "WebSocket",
                "chunk",
                "backpressure",
                "cancellation"
              ],
              "questions": [
                "텍스트 스트리밍에 SSE가 적합한 이유는?",
                "연결이 끊기면 실행도 종료되는가?"
              ]
            }
          ]
        },
        {
          "id": "3.5",
          "name": "Middleware와 디버깅",
          "priority": "핵심",
          "hours": 2,
          "refs": [
            10,
            40,
            17
          ],
          "practice": "실패 요청의 status, request ID, backend log를 연결한다.",
          "topics": [
            {
              "id": "3.5.1",
              "title": "Middleware",
              "detail": "횡단 관심사와 비즈니스 로직의 경계를 이해한다.",
              "keywords": [
                "middleware",
                "CORS",
                "auth",
                "request ID",
                "exception handler"
              ],
              "questions": [
                "CORS는 인증을 대체하는가?",
                "미들웨어 실행 순서가 중요한 이유는?"
              ]
            },
            {
              "id": "3.5.2",
              "title": "장애 추적",
              "detail": "브라우저·API·DB·pipeline 경계를 따라 가설을 검증한다.",
              "keywords": [
                "network waterfall",
                "stack trace",
                "correlation ID",
                "latency"
              ],
              "questions": [
                "UI가 비어 있을 때 첫 확인 지점은?",
                "API 성공인데 화면에 데이터가 없다면?"
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Agentic AI Engineering",
      "goal": "프레임워크에 의존하지 않고 agent의 실행 구조와 품질을 이해한다.",
      "chapters": [
        {
          "id": "4.1",
          "name": "LLM application 기초",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            6,
            30,
            38
          ],
          "practice": "mock LLM으로 구조화 응답을 받고 schema 오류를 처리한다.",
          "topics": [
            {
              "id": "4.1.1",
              "title": "LLM 인터페이스",
              "detail": "메시지 역할, 토큰, context 제한과 생성의 확률적 성격을 파악한다.",
              "keywords": [
                "token",
                "context window",
                "system message",
                "sampling",
                "structured output"
              ],
              "questions": [
                "같은 질문에 답이 달라지는 이유는?",
                "JSON 형식과 사실 정확성은 같은 문제인가?"
              ]
            },
            {
              "id": "4.1.2",
              "title": "Prompt와 context",
              "detail": "업무 지시, 예시, 데이터와 출력 제약을 구분한다.",
              "keywords": [
                "prompt",
                "few-shot",
                "context engineering",
                "schema validation"
              ],
              "questions": [
                "문서 전문을 항상 넣으면 좋은가?",
                "입력 데이터 안의 지시를 어떻게 취급해야 하는가?"
              ]
            }
          ]
        },
        {
          "id": "4.2",
          "name": "Tool calling과 MCP",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            16,
            29,
            30,
            35
          ],
          "practice": "읽기 전용 wafer 조회 도구를 가상 데이터로 구현한다.",
          "topics": [
            {
              "id": "4.2.1",
              "title": "Tool contract",
              "detail": "모델의 도구 요청과 애플리케이션 실행을 분리한다.",
              "keywords": [
                "function calling",
                "tool schema",
                "validation",
                "tool result"
              ],
              "questions": [
                "모델이 도구를 직접 실행하는가?",
                "입력 검증과 권한은 어디에서 처리하는가?"
              ]
            },
            {
              "id": "4.2.2",
              "title": "MCP",
              "detail": "host, client, server 및 tools/resources/prompts의 역할을 이해한다.",
              "keywords": [
                "MCP",
                "transport",
                "capability",
                "trust boundary"
              ],
              "questions": [
                "MCP와 REST API의 목적 차이는?",
                "모든 도구에 MCP가 필요한가?"
              ]
            }
          ]
        },
        {
          "id": "4.3",
          "name": "RAG와 도메인 지식",
          "priority": "핵심",
          "hours": 4,
          "refs": [
            6,
            35,
            38
          ],
          "practice": "가상 공정 문서에서 검색·근거 응답 테스트 세트를 만든다.",
          "topics": [
            {
              "id": "4.3.1",
              "title": "Retrieval pipeline",
              "detail": "문서 수집, chunking, embedding, 검색과 reranking을 이해한다.",
              "keywords": [
                "chunking",
                "embedding",
                "vector search",
                "BM25",
                "hybrid search",
                "reranking"
              ],
              "questions": [
                "공정 약어는 어떤 검색 방식에 유리한가?",
                "검색 실패와 생성 실패는 어떻게 구분하는가?"
              ]
            },
            {
              "id": "4.3.2",
              "title": "Grounding과 접근 권한",
              "detail": "출처와 문서 버전, 사용자 권한을 검색 단계부터 다룬다.",
              "keywords": [
                "grounding",
                "citation",
                "ACL",
                "metadata filter",
                "freshness"
              ],
              "questions": [
                "최신 문서와 폐기 문서가 함께 검색되면?",
                "권한 없는 문서가 context에 들어가지 않게 하려면?"
              ]
            }
          ]
        },
        {
          "id": "4.4",
          "name": "Workflow, Agent loop, Harness",
          "priority": "핵심",
          "hours": 4,
          "refs": [
            29,
            30,
            35,
            38,
            22
          ],
          "practice": "고정 workflow와 tool loop를 가상 분석 문제에 각각 설계한다.",
          "topics": [
            {
              "id": "4.4.1",
              "title": "실행 패턴",
              "detail": "정해진 workflow와 모델 주도 제어를 구분하고 단순한 패턴부터 선택한다.",
              "keywords": [
                "routing",
                "chaining",
                "parallelization",
                "evaluator-optimizer",
                "agent loop"
              ],
              "questions": [
                "어떤 업무는 agent보다 DAG가 적합한가?",
                "언제 종료해야 하는가?"
              ]
            },
            {
              "id": "4.4.2",
              "title": "Harness와 상태",
              "detail": "모델 외 실행 환경에서 도구·상태·제한·복구를 관리한다.",
              "keywords": [
                "harness",
                "checkpoint",
                "state machine",
                "budget",
                "sandbox",
                "retry"
              ],
              "questions": [
                "도구 실행 도중 프로세스가 종료되면?",
                "최대 step과 시간 제한을 어디에 두는가?"
              ]
            }
          ]
        },
        {
          "id": "4.5",
          "name": "Context, memory, multi-agent",
          "priority": "후속",
          "hours": 3,
          "refs": [
            6,
            29,
            22,
            35
          ],
          "practice": "대화 요약과 사용자 메모리의 저장·삭제 정책을 설계한다.",
          "topics": [
            {
              "id": "4.5.1",
              "title": "Memory lifecycle",
              "detail": "대화 이력과 장기 저장, 요약 및 검색의 차이를 이해한다.",
              "keywords": [
                "short-term memory",
                "long-term memory",
                "compaction",
                "retrieval"
              ],
              "questions": [
                "요약에서 중요한 조건이 사라지면?",
                "다른 사용자의 메모리가 섞이지 않게 하려면?"
              ]
            },
            {
              "id": "4.5.2",
              "title": "Multi-agent orchestration",
              "detail": "분업과 전달 비용을 비교하고 단일 agent 기준선을 유지한다.",
              "keywords": [
                "delegation",
                "handoff",
                "supervisor",
                "shared state"
              ],
              "questions": [
                "단일 agent로 해결 가능한 문제는?",
                "에이전트 사이 오류가 누적되면 어떻게 추적하는가?"
              ]
            }
          ]
        },
        {
          "id": "4.6",
          "name": "Agent evaluation과 안전성",
          "priority": "핵심",
          "hours": 4,
          "refs": [
            18,
            44,
            30,
            31,
            35
          ],
          "practice": "정상·검색 실패·권한 위반·도구 오류를 포함한 15개 평가 사례를 작성한다.",
          "topics": [
            {
              "id": "4.6.1",
              "title": "평가 설계",
              "detail": "정답, 도구 경로, 업무 성공, latency 및 비용을 분리해 측정한다.",
              "keywords": [
                "golden dataset",
                "task success",
                "tool accuracy",
                "groundedness",
                "grader"
              ],
              "questions": [
                "최종 답이 맞아도 잘못된 도구를 쓰면 성공인가?",
                "LLM judge의 편향을 어떻게 확인하는가?"
              ]
            },
            {
              "id": "4.6.2",
              "title": "안전성과 관측",
              "detail": "외부 콘텐츠를 불신하고 최소 권한과 실행 로그를 확보한다.",
              "keywords": [
                "prompt injection",
                "least privilege",
                "human approval",
                "trace",
                "audit"
              ],
              "questions": [
                "검색 문서 속 악성 지시를 어떻게 격리하는가?",
                "쓰기 도구 실행에 어떤 승인 절차가 필요한가?"
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Frontend & Python Backend Development",
      "goal": "AI가 만든 변경을 읽고 작은 기능을 직접 구현·검증한다.",
      "chapters": [
        {
          "id": "5.1",
          "name": "HTML & CSS",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            9,
            36,
            11
          ],
          "practice": "semantic HTML과 CSS만으로 반응형 분석 화면을 만든다.",
          "topics": [
            {
              "id": "5.1.1",
              "title": "HTML 구조",
              "detail": "문서 요소 및 form의 의미와 접근성을 이해한다.",
              "keywords": [
                "semantic HTML",
                "label",
                "form",
                "button",
                "table"
              ],
              "questions": [
                "div 대신 button을 쓰는 이유는?",
                "form 입력의 label을 연결하는 방법은?"
              ]
            },
            {
              "id": "5.1.2",
              "title": "CSS layout",
              "detail": "cascade, box model, flex/grid, 반응형 동작을 읽는다.",
              "keywords": [
                "specificity",
                "box model",
                "flexbox",
                "grid",
                "media query"
              ],
              "questions": [
                "스타일이 적용되지 않을 때 무엇을 확인하는가?",
                "overflow가 생기는 이유는?"
              ]
            }
          ]
        },
        {
          "id": "5.2",
          "name": "JavaScript & TypeScript",
          "priority": "핵심",
          "hours": 4,
          "refs": [
            9,
            13,
            25
          ],
          "practice": "API 응답을 필터링하고 오류를 표시하는 작은 JS 모듈을 만든다.",
          "topics": [
            {
              "id": "5.2.1",
              "title": "JS essentials",
              "detail": "객체, 배열, 함수, 모듈, 비동기 처리 코드를 읽는다.",
              "keywords": [
                "map",
                "filter",
                "destructuring",
                "closure",
                "Promise",
                "ES modules"
              ],
              "questions": [
                "객체 참조 변경이 미치는 영향은?",
                "await에서 오류를 어떻게 처리하는가?"
              ]
            },
            {
              "id": "5.2.2",
              "title": "TypeScript essentials",
              "detail": "API 계약과 UI props 타입을 정의하고 runtime validation과 구분한다.",
              "keywords": [
                "type",
                "interface",
                "union",
                "generic",
                "narrowing"
              ],
              "questions": [
                "optional 필드를 안전하게 읽는 법은?",
                "TS 타입만으로 외부 JSON을 검증할 수 있는가?"
              ]
            }
          ]
        },
        {
          "id": "5.3",
          "name": "React 기초와 상태 관리",
          "priority": "핵심",
          "hours": 4,
          "refs": [
            12,
            9
          ],
          "practice": "가상 추론 결과 표에 검색·필터·loading 상태를 구현한다.",
          "topics": [
            {
              "id": "5.3.1",
              "title": "Component model",
              "detail": "컴포넌트 조합, props, JSX, event를 읽는다.",
              "keywords": [
                "component",
                "JSX",
                "props",
                "key",
                "conditional rendering"
              ],
              "questions": [
                "컴포넌트를 분리하는 기준은?",
                "리스트 key에 index를 쓰면 언제 문제가 되는가?"
              ]
            },
            {
              "id": "5.3.2",
              "title": "State와 effect",
              "detail": "상태 위치와 렌더링, 외부 동기화 책임을 이해한다.",
              "keywords": [
                "useState",
                "useEffect",
                "derived state",
                "dependency",
                "cleanup"
              ],
              "questions": [
                "필터 결과를 별도 state로 저장해야 하는가?",
                "요청 경쟁과 effect cleanup은 어떻게 해결하는가?"
              ]
            }
          ]
        },
        {
          "id": "5.4",
          "name": "Flask & FastAPI",
          "priority": "핵심",
          "hours": 4,
          "refs": [
            14,
            15,
            41,
            46
          ],
          "practice": "동일한 조회 endpoint를 두 프레임워크에서 구현해 비교한다.",
          "topics": [
            {
              "id": "5.4.1",
              "title": "Flask application",
              "detail": "라우팅, blueprint, request context, app factory 구조를 이해한다.",
              "keywords": [
                "WSGI",
                "blueprint",
                "app factory",
                "request context"
              ],
              "questions": [
                "route와 business logic을 분리하는 이유는?",
                "Flask의 context는 왜 필요한가?"
              ]
            },
            {
              "id": "5.4.2",
              "title": "FastAPI application",
              "detail": "스키마 검증, dependency injection과 async 실행을 이해한다.",
              "keywords": [
                "ASGI",
                "Pydantic",
                "dependency injection",
                "async def"
              ],
              "questions": [
                "async endpoint에 blocking I/O가 있으면?",
                "422 오류는 어떤 상황인가?"
              ]
            }
          ]
        },
        {
          "id": "5.5",
          "name": "데이터 접근과 테스트",
          "priority": "후속",
          "hours": 3,
          "refs": [
            20,
            42,
            19,
            15
          ],
          "practice": "가상 DB 조회 endpoint의 정상/결측/권한 오류 테스트를 만든다.",
          "topics": [
            {
              "id": "5.5.1",
              "title": "Persistence",
              "detail": "쿼리·트랜잭션·connection pool과 서비스 계층을 이해한다.",
              "keywords": [
                "SQL",
                "transaction",
                "repository",
                "connection pool",
                "N+1"
              ],
              "questions": [
                "조회 요청마다 연결을 새로 만들면?",
                "파라미터 바인딩이 필요한 이유는?"
              ]
            },
            {
              "id": "5.5.2",
              "title": "Testing과 코드 리뷰",
              "detail": "단위·통합·E2E를 구분하고 AI 변경의 회귀 위험을 확인한다.",
              "keywords": [
                "pytest",
                "mock",
                "integration",
                "Playwright",
                "regression"
              ],
              "questions": [
                "어디까지 mock해야 하는가?",
                "화면이 보이는 것 외에 무엇을 검증해야 하는가?"
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Service Architecture & Operations",
      "goal": "기존 담당자와 함께 운영 변경을 안전하게 수행한다.",
      "chapters": [
        {
          "id": "6.1",
          "name": "서비스 아키텍처와 경계",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            5,
            34,
            41
          ],
          "practice": "실제 서비스 한 기능의 요청·데이터·Airflow 경계를 내부 문서로 그린다.",
          "topics": [
            {
              "id": "6.1.1",
              "title": "책임 분리",
              "detail": "UI, API, business logic, 데이터 및 pipeline의 변경 경계를 정의한다.",
              "keywords": [
                "layered architecture",
                "service boundary",
                "coupling",
                "cohesion"
              ],
              "questions": [
                "온라인 조회와 배치 추론을 어떻게 분리하는가?",
                "API가 pipeline 세부 구현에 의존하는가?"
              ]
            },
            {
              "id": "6.1.2",
              "title": "신뢰성 기본",
              "detail": "실패 모드와 재시도, 타임아웃, 멱등성을 설계한다.",
              "keywords": [
                "retry",
                "timeout",
                "idempotency",
                "circuit breaker",
                "graceful degradation"
              ],
              "questions": [
                "동일 작업이 두 번 실행되면?",
                "부분 실패 시 무엇을 사용자에게 보여주는가?"
              ]
            }
          ]
        },
        {
          "id": "6.2",
          "name": "인증·인가와 보안",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            18,
            10,
            15
          ],
          "practice": "읽기·쓰기 권한 매트릭스와 데이터 노출 경계를 작성한다.",
          "topics": [
            {
              "id": "6.2.1",
              "title": "AuthN/AuthZ",
              "detail": "사용자 신원과 리소스 권한을 구분하고 서버 측에서 검증한다.",
              "keywords": [
                "SSO",
                "session",
                "RBAC",
                "ACL",
                "CSRF"
              ],
              "questions": [
                "버튼을 숨기는 것으로 권한 제어가 되는가?",
                "사용자 권한을 언제 재검증하는가?"
              ]
            },
            {
              "id": "6.2.2",
              "title": "보안 운영",
              "detail": "비밀 관리와 로그 마스킹, 외부 입력 검증을 이해한다.",
              "keywords": [
                "secret",
                "XSS",
                "SQL injection",
                "audit",
                "data classification"
              ],
              "questions": [
                "로그에 무엇을 남기면 안 되는가?",
                "agent 도구의 서비스 계정 권한은 어떻게 제한하는가?"
              ]
            }
          ]
        },
        {
          "id": "6.3",
          "name": "Observability와 성능",
          "priority": "핵심",
          "hours": 3,
          "refs": [
            17,
            34,
            40
          ],
          "practice": "웹 요청과 agent 실행의 관측 지표 및 장애 판별표를 만든다.",
          "topics": [
            {
              "id": "6.3.1",
              "title": "관측 가능성",
              "detail": "로그·메트릭·트레이스의 관계와 SLI/SLO를 이해한다.",
              "keywords": [
                "structured log",
                "trace",
                "span",
                "SLI",
                "SLO",
                "p95"
              ],
              "questions": [
                "평균 latency가 장애를 숨기는 이유는?",
                "하나의 agent 실행을 어떻게 추적하는가?"
              ]
            },
            {
              "id": "6.3.2",
              "title": "성능 병목",
              "detail": "브라우저 렌더링, API, DB, 모델 호출 병목을 측정한다.",
              "keywords": [
                "TTFT",
                "latency",
                "throughput",
                "profiling",
                "cache"
              ],
              "questions": [
                "토큰 생성 지연과 검색 지연을 어떻게 구분하는가?",
                "캐시가 오래된 결과를 제공할 위험은?"
              ]
            }
          ]
        },
        {
          "id": "6.4",
          "name": "배포·변경·장애 대응",
          "priority": "후속",
          "hours": 3,
          "refs": [
            34,
            19,
            20
          ],
          "practice": "담당 선배와 함께 기존 배포/rollback 절차를 확인하고 runbook을 작성한다.",
          "topics": [
            {
              "id": "6.4.1",
              "title": "Release engineering",
              "detail": "환경별 설정, CI 테스트, 단계적 배포와 rollback을 이해한다.",
              "keywords": [
                "CI/CD",
                "staging",
                "feature flag",
                "rollback",
                "migration"
              ],
              "questions": [
                "코드 rollback과 DB migration rollback은 어떻게 다른가?",
                "배포 승인 조건은?"
              ]
            },
            {
              "id": "6.4.2",
              "title": "Incident management",
              "detail": "장애 영향도와 복구 우선순위를 정의하고 재발 방지를 기록한다.",
              "keywords": [
                "runbook",
                "incident",
                "postmortem",
                "error budget"
              ],
              "questions": [
                "복구와 근본 원인 분석 중 무엇을 먼저 하는가?",
                "재발 방지 완료를 어떻게 검증하는가?"
              ]
            }
          ]
        }
      ]
    }
  ],
  "resources": [
    {
      "id": 1,
      "type": "book",
      "title": "The Design of Everyday Things — Don Norman",
      "url": "https://mitpress.mit.edu/9780262525671/the-design-of-everyday-things/",
      "scope": "행동의 단계, mental model, signifier"
    },
    {
      "id": 2,
      "type": "book",
      "title": "Don't Make Me Think — Steve Krug",
      "url": "https://sensible.com/dont-make-me-think/",
      "scope": "탐색과 사용성"
    },
    {
      "id": 3,
      "type": "book",
      "title": "Thinking with Type — Ellen Lupton",
      "url": "https://thinkingwithtype.com/",
      "scope": "타이포그래피와 그리드"
    },
    {
      "id": 4,
      "type": "book",
      "title": "Storytelling with Data — Cole Nussbaumer Knaflic",
      "url": "https://www.storytellingwithdata.com/books",
      "scope": "차트 선택과 강조"
    },
    {
      "id": 5,
      "type": "book",
      "title": "Designing Data-Intensive Applications — Martin Kleppmann 외",
      "url": "https://dataintensive.net/",
      "scope": "저장, 신뢰성, 분산 시스템 (심화)"
    },
    {
      "id": 6,
      "type": "book",
      "title": "AI Engineering — Chip Huyen",
      "url": "https://huyenchip.com/ai-engineering-book/",
      "scope": "LLM application, 평가, 운영"
    },
    {
      "id": 7,
      "type": "article",
      "title": "NN/g: 10 Usability Heuristics",
      "url": "https://www.nngroup.com/articles/ten-usability-heuristics/",
      "scope": "사용성 평가 기준"
    },
    {
      "id": 8,
      "type": "article",
      "title": "Laws of UX",
      "url": "https://lawsofux.com/",
      "scope": "인지 원리와 적용 한계"
    },
    {
      "id": 9,
      "type": "article",
      "title": "MDN Learn Web Development",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development",
      "scope": "HTML, CSS, JS, 브라우저"
    },
    {
      "id": 10,
      "type": "article",
      "title": "MDN HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
      "scope": "HTTP, 캐시, 상태 코드"
    },
    {
      "id": 11,
      "type": "article",
      "title": "WCAG 2.2",
      "url": "https://www.w3.org/TR/WCAG22/",
      "scope": "접근성 기준"
    },
    {
      "id": 12,
      "type": "article",
      "title": "React Learn",
      "url": "https://react.dev/learn",
      "scope": "컴포넌트, 상태, effect"
    },
    {
      "id": 13,
      "type": "article",
      "title": "TypeScript Handbook",
      "url": "https://www.typescriptlang.org/docs/handbook/intro",
      "scope": "타입 시스템"
    },
    {
      "id": 14,
      "type": "article",
      "title": "Flask Tutorial",
      "url": "https://flask.palletsprojects.com/en/stable/tutorial/",
      "scope": "라우팅, 앱 구조, 테스트"
    },
    {
      "id": 15,
      "type": "article",
      "title": "FastAPI Tutorial (한국어)",
      "url": "https://fastapi.tiangolo.com/ko/tutorial/",
      "scope": "스키마, 의존성, async"
    },
    {
      "id": 16,
      "type": "article",
      "title": "MCP Documentation",
      "url": "https://modelcontextprotocol.io/",
      "scope": "도구 연결 프로토콜"
    },
    {
      "id": 17,
      "type": "article",
      "title": "OpenTelemetry Documentation",
      "url": "https://opentelemetry.io/docs/",
      "scope": "로그, 메트릭, 트레이스"
    },
    {
      "id": 18,
      "type": "article",
      "title": "OWASP Top 10 for LLM Applications",
      "url": "https://genai.owasp.org/llm-top-10/",
      "scope": "인젝션, 정보 유출, 권한"
    },
    {
      "id": 19,
      "type": "article",
      "title": "Playwright Documentation",
      "url": "https://playwright.dev/docs/intro",
      "scope": "브라우저 E2E 테스트"
    },
    {
      "id": 20,
      "type": "article",
      "title": "pytest Documentation",
      "url": "https://docs.pytest.org/en/stable/",
      "scope": "백엔드 테스트"
    },
    {
      "id": 21,
      "type": "video",
      "title": "Harvard CS50W — User Interfaces",
      "url": "https://www.youtube.com/watch?v=jrBhi8wbzPw",
      "scope": "브라우저 UI와 비동기 인터랙션"
    },
    {
      "id": 22,
      "type": "video",
      "title": "Anthropic — Building more effective AI agents",
      "url": "https://www.youtube.com/watch?v=uhJJgc-0iTQ",
      "scope": "에이전트 패턴과 도구"
    },
    {
      "id": 23,
      "type": "university",
      "title": "MIT 6.831 UI Design and Implementation",
      "url": "https://ocw.mit.edu/courses/6-831-user-interface-design-and-implementation-spring-2011/",
      "scope": "HCI 이론, 프로토타입, 평가; 고전 강의"
    },
    {
      "id": 24,
      "type": "university",
      "title": "Stanford CS147 HCI (2026)",
      "url": "https://hci.stanford.edu/courses/cs147/2026/au/index.html",
      "scope": "사용자 연구와 디자인 프로세스"
    },
    {
      "id": 25,
      "type": "university",
      "title": "Harvard CS50 Web Programming",
      "url": "https://cs50.harvard.edu/web/",
      "scope": "HTTP, JS, SQL, 웹 구조; Django 예제는 선택"
    },
    {
      "id": 26,
      "type": "certificate",
      "title": "Google UX Design Professional Certificate",
      "url": "https://www.coursera.org/professional-certificates/google-ux-design",
      "scope": "입문 과정 수료증; 유료 조건 확인"
    },
    {
      "id": 27,
      "type": "certificate",
      "title": "NN/g UX Certification",
      "url": "https://www.nngroup.com/ux-certification/",
      "scope": "UX 전문 교육 및 시험; 비용 확인"
    },
    {
      "id": 28,
      "type": "certificate",
      "title": "Hugging Face Agents Course certificate",
      "url": "https://huggingface.co/learn/agents-course/en/unit0/introduction",
      "scope": "과정 수료 조건 확인; 전문 자격시험과 다름"
    },
    {
      "id": 29,
      "type": "blog",
      "title": "Anthropic — Building effective agents",
      "url": "https://www.anthropic.com/research/building-effective-agents",
      "scope": "workflow와 agent, 복잡도 선택"
    },
    {
      "id": 30,
      "type": "blog",
      "title": "OpenAI — A practical guide to building AI agents",
      "url": "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/",
      "scope": "도구, 오케스트레이션, guardrail"
    },
    {
      "id": 31,
      "type": "blog",
      "title": "Microsoft HAX Toolkit",
      "url": "https://www.microsoft.com/en-us/haxtoolkit/",
      "scope": "Human-AI interaction과 오류 복구"
    },
    {
      "id": 32,
      "type": "blog",
      "title": "Google People + AI Guidebook",
      "url": "https://pair.withgoogle.com/guidebook-v2/",
      "scope": "신뢰, 설명, 사용자 제어"
    },
    {
      "id": 33,
      "type": "blog",
      "title": "IBM Carbon Design System",
      "url": "https://www.carbondesignsystem.com/getting-started/designing/overview",
      "scope": "기업형 UI, grid, component, 시각화"
    },
    {
      "id": 34,
      "type": "blog",
      "title": "Google SRE Books",
      "url": "https://sre.google/books/",
      "scope": "SLO, 모니터링, 장애 대응"
    },
    {
      "id": 35,
      "type": "course",
      "title": "Hugging Face Agents Course",
      "url": "https://huggingface.co/learn/agents-course/en/unit0/introduction",
      "scope": "도구, agent 구현, 평가 실습"
    },
    {
      "id": 36,
      "type": "course",
      "title": "Google web.dev Learn",
      "url": "https://web.dev/learn/",
      "scope": "CSS, 접근성, 성능"
    },
    {
      "id": 37,
      "type": "course",
      "title": "Google PAIR Codelab",
      "url": "https://codelabs.developers.google.com/codelabs/pair-guidebook",
      "scope": "AI 신뢰 설계 실습"
    },
    {
      "id": 38,
      "type": "course",
      "title": "OpenAI Building Agents",
      "url": "https://developers.openai.com/tracks/building-agents",
      "scope": "agent 구성과 평가"
    },
    {
      "id": 39,
      "type": "course",
      "title": "NN/g Information Architecture",
      "url": "https://www.nngroup.com/courses/information-architecture/",
      "scope": "정보 구조 설계; 유료 과정"
    },
    {
      "id": 40,
      "type": "article",
      "title": "Chrome DevTools Network",
      "url": "https://developer.chrome.com/docs/devtools/network/",
      "scope": "요청 추적 및 디버깅"
    },
    {
      "id": 41,
      "type": "article",
      "title": "OpenAPI Specification",
      "url": "https://spec.openapis.org/oas/latest.html",
      "scope": "API 계약"
    },
    {
      "id": 42,
      "type": "article",
      "title": "PostgreSQL Tutorial",
      "url": "https://www.postgresql.org/docs/current/tutorial.html",
      "scope": "SQL, 트랜잭션 기초"
    },
    {
      "id": 43,
      "type": "article",
      "title": "IBM Carbon Data Visualization",
      "url": "https://www.carbondesignsystem.com/data-visualization/overview/",
      "scope": "기업형 차트 설계"
    },
    {
      "id": 44,
      "type": "article",
      "title": "OpenAI Evaluation guide",
      "url": "https://platform.openai.com/docs/guides/evals",
      "scope": "평가 데이터와 grader"
    },
    {
      "id": 45,
      "type": "article",
      "title": "MDN Server-sent events",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events",
      "scope": "스트리밍 응답"
    },
    {
      "id": 46,
      "type": "article",
      "title": "Python asyncio",
      "url": "https://docs.python.org/3/library/asyncio.html",
      "scope": "동시성 및 cancellation"
    }
  ]
};
