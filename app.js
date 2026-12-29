const { jsx } = require("react/jsx-runtime");

       
       const entries = [
         { reference: "창세기 1장 1절", verse: "태초에 하나님이 천지를 창조하시니라" },
           { reference: "창세기 28장 15절", verse: "내가 너와 함께 있어 네가 어디로 가든지 너를 지키며" },
             { reference: "출애굽기 14장 14절", verse: "여호와께서 너희를 위하여 싸우시리니 너희는 가만히 있을지니라" },
               { reference: "민수기 6장 24절", verse: "여호와는 네게 복을 주시고 너를 지키시기를 원하며" },
                 { reference: "신명기 31장 8절", verse: "여호와 그가 네 앞서 행하시며 너와 함께 하사 너를 떠나지 아니하시며 버리지 아니하시리니" },
                   { reference: "여호수아 1장 9절", verse: "마음을 강하게 하고 담대히 하라 두려워 말며 놀라지 말라" },
                     { reference: "사무엘상 16장 7절", verse: "사람은 외모를 보거니와 나 여호와는 중심을 보느니라" },
                       { reference: "역대상 16장 11절", verse: "여호와와 그 능력을 구할지어다 그 얼굴을 항상 구할지어다" },
                         { reference: "느헤미야 8장 10절", verse: "여호와를 기뻐하는 것이 너희의 힘이니라" },
                           { reference: "욥기 19장 25절", verse: "내가 알기에는 나의 구속자가 살아 계시니" },
                             { reference: "시편 16편 8절", verse: "내가 여호와를 항상 내 앞에 모심이여 그가 내 우편에 계시므로 내가 요동치 아니하리로다" },
                               { reference: "시편 18편 2절", verse: "여호와는 나의 반석이시요 나의 요새시요 나를 건지시는 자시요" },
                                 { reference: "시편 23편 1절", verse: "여호와는 나의 목자시니 내가 부족함이 없으리로다" },
                                   { reference: "시편 27편 1절", verse: "여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요" },
                                     { reference: "시편 29편 11절", verse: "여호와께서 자기 백성에게 힘을 주심이여 여호와께서 자기 백성에게 평강의 복을 주시리로다" },
                                       { reference: "시편 34편 8절", verse: "너희는 여호와의 선하심을 맛보아 알지어다 그에게 피하는 자는 복이 있도다" },
                                         { reference: "시편 37편 5절", verse: "너의 길을 여호와께 맡기라 저를 의지하면 저가 이루시고" },
                                           { reference: "시편 46편 1절", verse: "하나님은 우리의 피난처시요 힘이시니 환난 중에 만날 큰 도움이시라" },
                                             { reference: "시편 55편 22절", verse: "네 짐을 여호와께 맡겨 버리라 너를 붙드시고" },
                                               { reference: "시편 62편 1절", verse: "나의 영혼이 잠잠히 하나님만 바람이여 나의 구원이 그에게서 나는도다" },
                                                 { reference: "시편 91편 2절", verse: "저는 나의 피난처요 나의 요새요 나의 의뢰하는 하나님이라 하리니" },
                                                   { reference: "시편 100편 5절", verse: "대저 여호와는 선하시니 그 인자하심이 영원하고" },
                                                     { reference: "시편 119편 105절", verse: "주의 말씀은 내 발에 등이요 내 길에 빛이니이다" },
                                                       { reference: "시편 121편 2절", verse: "나의 도움이 천지를 지으신 여호와에게서로다" },
                                                         { reference: "시편 136편 1절", verse: "여호와께 감사하라 그는 선하시며 그 인자하심이 영원함이로다" },
                                                           { reference: "시편 139편 14절", verse: "내가 주께 감사하옴은 나를 지으심이 신묘막측하심이라" },
                                                             { reference: "잠언 3장 5절", verse: "너는 마음을 다하여 여호와를 의뢰하고 네 명철을 의지하지 말라" },
                                                               { reference: "잠언 3장 6절", verse: "너는 범사에 그를 인정하라 그리하면 네 길을 지도하시리라" },
                                                                 { reference: "잠언 16장 3절", verse: "너의 행사를 여호와께 맡기라 그리하면 너의 경영하는 것이 이루리라" },
                                                                   { reference: "잠언 17장 17절", verse: "친구는 사랑이 끊이지 아니하고 형제는 위급한 때까지 위하여 났느니라" },
                                                                     { reference: "잠언 18장 10절", verse: "여호와의 이름은 견고한 망대라 의인은 그리로 달려가서 안전함을 얻느니라" },
                                                                       { reference: "전도서 3장 1절", verse: "천하에 범사가 기한이 있고 모든 목적이 이룰 때가 있나니" },
                                                                         { reference: "이사야 26장 3절", verse: "주께서 심지가 견고한 자를 평강에 평강으로 지키시리니" },
                                                                           { reference: "이사야 40장 31절", verse: "오직 여호와를 앙망하는 자는 새 힘을 얻으리니" },
                                                                             { reference: "이사야 41장 10절", verse: "두려워 말라 내가 너와 함께 함이니라 놀라지 말라 나는 네 하나님이 됨이니라" },
                                                                               { reference: "이사야 43장 2절", verse: "네가 물 가운데로 지날 때에 내가 함께할 것이라" },
                                                                                 { reference: "예레미야 29장 11절", verse: "너희를 향한 나의 생각은 내가 아나니 평안이요 재앙이 아니니라" },
                                                                                   { reference: "예레미야애가 3장 23절", verse: "이것이 아침마다 새로우니 주의 성실이 크도소이다" },
                                                                                     { reference: "에스겔 36장 26절", verse: "또 새 영을 너희 속에 두고 새 마음을 너희에게 주되" },
                                                                                       { reference: "미가 6장 8절", verse: "오직 공의를 행하며 인자를 사랑하며 겸손히 네 하나님과 함께 행하는 것이 아니냐" },
                                                                                         { reference: "나훔 1장 7절", verse: "여호와는 선하시며 환난 날에 산성이시라" },
                                                                                           { reference: "하박국 3장 18절", verse: "나는 여호와를 인하여 즐거워하며 나의 구원의 하나님을 인하여 기뻐하리로다" },
                                                                                             { reference: "스바냐 3장 17절", verse: "너의 하나님 여호와가 너의 가운데 계시니 그는 구원을 베푸실 전능자시라" },
                                                                                               { reference: "말라기 3장 6절", verse: "나 여호와는 변역지 아니하나니" },
                                                                                                 { reference: "마태복음 5장 9절", verse: "화평케 하는 자는 복이 있나니 저희가 하나님의 아들이라 일컬음을 받을 것임이요" },
                                                                                                   { reference: "마태복음 6장 21절", verse: "네 보물 있는 그 곳에는 네 마음도 있느니라" },
                                                                                                     { reference: "마태복음 6장 33절", verse: "너희는 먼저 그의 나라와 그의 의를 구하라" },
                                                                                                       { reference: "마태복음 6장 34절", verse: "그러므로 내일 일을 위하여 염려하지 말라 내일 일은 내일 염려할 것이요" },
                                                                                                         { reference: "마태복음 7장 7절", verse: "구하라 그러면 너희에게 주실 것이요 찾으라 그러면 찾을 것이요" },
                                                                                                           { reference: "마태복음 11장 28절", verse: "수고하고 무거운 짐진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라" },
                                                                                                             { reference: "마태복음 19장 26절", verse: "사람으로는 할 수 없으되 하나님으로서는 다 할 수 있느니라" },
                                                                                                               { reference: "마가복음 9장 23절", verse: "할 수 있거든이 무슨 말이냐 믿는 자에게는 능치 못할 일이 없느니라" },
                                                                                                                 { reference: "마가복음 10장 27절", verse: "사람으로는 할 수 없으되 하나님으로는 그렇지 아니하니 하나님으로서는 다 하실 수 있느니라" },
                                                                                                                   { reference: "누가복음 1장 37절", verse: "대저 하나님의 모든 말씀은 능치 못하심이 없느니라" },
                                                                                                                     { reference: "누가복음 6장 31절", verse: "남에게 대접을 받고자 하는대로 너희도 남을 대접하라" },
                                                                                                                       { reference: "누가복음 12장 32절", verse: "적은 무리여 무서워 말라 너희 아버지께서 그 나라를 너희에게 주시기를 기뻐하시느니라" },
                                                                                                                         { reference: "요한복음 1장 5절", verse: "빛이 어두움에 비취되 어두움이 깨닫지 못하더라" },
                                                                                                                           { reference: "요한복음 3장 16절", verse: "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니" },
                                                                                                                             { reference: "요한복음 8장 12절", verse: "나는 세상의 빛이니 나를 따르는 자는 어두움에 다니지 아니하고 생명의 빛을 얻으리라" },
                                                                                                                               { reference: "요한복음 10장 10절", verse: "내가 온 것은 양으로 생명을 얻게 하고 더 풍성히 얻게 하려는 것이라" },
                                                                                                                                 { reference: "요한복음 13장 34절", verse: "새 계명을 너희에게 주노니 서로 사랑하라" },
                                                                                                                                   { reference: "요한복음 14장 1절", verse: "너희는 마음에 근심하지 말라 하나님을 믿으니 또 나를 믿으라" },
                                                                                                                                     { reference: "요한복음 14장 6절", verse: "내가 곧 길이요 진리요 생명이니" },
                                                                                                                                       { reference: "요한복음 14장 27절", verse: "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라" },
                                                                                                                                         { reference: "요한복음 15장 12절", verse: "내 계명은 곧 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라 하는 이것이니라" },
                                                                                                                                           { reference: "사도행전 1장 8절", verse: "오직 성령이 너희에게 임하시면 너희가 권능을 받고" },
                                                                                                                                             { reference: "로마서 5장 8절", verse: "우리가 아직 죄인 되었을 때에 그리스도께서 우리를 위하여 죽으심으로" },
                                                                                                                                               { reference: "로마서 8장 28절", verse: "하나님을 사랑하는 자 곧 그 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라" },
                                                                                                                                                 { reference: "로마서 8장 31절", verse: "만일 하나님이 우리를 위하시면 누가 우리를 대적하리요" },
                                                                                                                                                   { reference: "로마서 12장 12절", verse: "소망 중에 즐거워하며 환난 중에 참으며 기도에 항상 힘쓰며" },
                                                                                                                                                     { reference: "로마서 15장 13절", verse: "소망의 하나님이 모든 기쁨과 평강을 믿음 안에서 너희에게 충만케 하사" },
                                                                                                                                                       { reference: "고린도전서 10장 13절", verse: "오직 하나님은 미쁘사 너희가 감당치 못할 시험 당함을 허락지 아니하시고" },
                                                                                                                                                         { reference: "고린도전서 13장 4절", verse: "사랑은 오래 참고 사랑은 온유하며" },
                                                                                                                                                           { reference: "고린도전서 13장 13절", verse: "그런즉 믿음 소망 사랑 이 세 가지는 항상 있을 것인데 그 중에 제일은 사랑이라" },
                                                                                                                                                             { reference: "고린도후서 4장 16절", verse: "그러므로 우리가 낙심하지 아니하노니" },
                                                                                                                                                               { reference: "고린도후서 5장 7절", verse: "이는 우리가 믿음으로 행하고 보는 것으로 하지 아니함이로라" },
                                                                                                                                                                 { reference: "갈라디아서 5장 22절", verse: "오직 성령의 열매는 사랑과 희락과 화평과 오래 참음과 자비와 양선과 충성과" },
                                                                                                                                                                   { reference: "갈라디아서 6장 9절", verse: "우리가 선을 행하되 낙심하지 말지니 피곤하지 아니하면 때가 이르매 거두리라" },
                                                                                                                                                                     { reference: "에베소서 2장 10절", verse: "우리는 그의 만드신 바라 그리스도 예수 안에서 선한 일을 위하여 지으심을 받은 자니" },
                                                                                                                                                                       { reference: "에베소서 4장 32절", verse: "서로 인자하게 하며 불쌍히 여기며 서로 용서하기를" },
                                                                                                                                                                         { reference: "에베소서 6장 10절", verse: "종말로 너희가 주 안에서와 그 힘의 능력으로 강건하여지고" },
                                                                                                                                                                           { reference: "빌립보서 4장 6절", verse: "아무 것도 염려하지 말고 오직 모든 일에 기도와 간구로" },
                                                                                                                                                                             { reference: "빌립보서 4장 7절", verse: "그리하면 모든 지각에 뛰어난 하나님의 평강이 너희 마음과 생각을 지키시리라" },
                                                                                                                                                                               { reference: "빌립보서 4장 13절", verse: "내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라" },
                                                                                                                                                                                 { reference: "골로새서 3장 15절", verse: "그리스도의 평강이 너희 마음을 주장하게 하라" },
                                                                                                                                                                                   { reference: "데살로니가전서 5장 16절", verse: "항상 기뻐하라" },
                                                                                                                                                                                     { reference: "데살로니가전서 5장 17절", verse: "쉬지 말고 기도하라" },
                                                                                                                                                                                       { reference: "데살로니가전서 5장 18절", verse: "범사에 감사하라 이는 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라" },
                                                                                                                                                                                         { reference: "디모데후서 1장 7절", verse: "하나님이 우리에게 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 근신하는 마음이니" },
                                                                                                                                                                                           { reference: "히브리서 11장 1절", verse: "믿음은 바라는 것들의 실상이요 보지 못하는 것들의 증거니" },
                                                                                                                                                                                             { reference: "히브리서 13장 5절", verse: "내가 과연 너희를 버리지 아니하고 과연 너희를 떠나지 아니하리라" },
                                                                                                                                                                                               { reference: "야고보서 1장 5절", verse: "너희 중에 누구든지 지혜가 부족하거든 모든 사람에게 후히 주시고 꾸짖지 아니하시는 하나님께 구하라" },
                                                                                                                                                                                                 { reference: "야고보서 4장 8절", verse: "하나님을 가까이 하라 그리하면 너희를 가까이 하시리라" },
                                                                                                                                                                                                   { reference: "베드로전서 5장 7절", verse: "너희 염려를 다 주께 맡겨 버리라 이는 저가 너희를 권고하심이니라" },
                                                                                                                                                                                                     { reference: "요한일서 4장 19절", verse: "우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라" },
                                                                                                                                                                                                       { reference: "요한일서 5장 14절", verse: "그를 향하여 우리의 가진 바 담대한 것이 이것이니 그의 뜻대로 무엇을 구하면 들으심이라" },
                                                                                                                                                                                                         { reference: "요한삼서 1장 2절", verse: "사랑하는 자여 네 영혼이 잘 됨 같이 네가 범사에 잘 되고 강건하기를 내가 간구하노라" },
                                                                                                                                                                                                           { reference: "요한계시록 21장 4절", verse: "모든 눈물을 그 눈에서 씻기시매 다시 사망이 없고 애통하는 것이나 곡하는 것이나 아픈 것이 다시 있지 아니하리니" }
                                                                                                                                                                                                           ];

                                                                                                                                                                                                           function getTodayVerse() {
                                                                                                                                                                                                              const dateParts = new Intl.DateTimeFormat("en-CA", {
                                                                                                                                                                                                                  timeZone: "Asia/Seoul",
                                                                                                                                                                                                                      year: "numeric",
                                                                                                                                                                                                                          month: "2-digit",
                                                                                                                                                                                                                              day: "2-digit"
                                                                                                                                                                                                                                }).formatToParts(new Date());

                                                                                                                                                                                                                                  const parts = {};
                                                                                                                                                                                                                                    dateParts.forEach(part => {
                                                                                                                                                                                                                                        parts[part.type] = part.value;
                                                                                                                                                                                                                                          });

                                                                                                                                                                                                                                            const dateKey = `${parts.year}-${parts.month}-${parts.day}`;

                                                                                                                                                                                                                                              let hash = 0;
                                                                                                                                                                                                                                                for (let i = 0; i < dateKey.length; i++) {
                                                                                                                                                                                                                                                    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                        const index = hash % entries.length;

                                                                                                                                                                                                                                                          return {
                                                                                                                                                                                                                                                              verse: entries[index],
                                                                                                                                                                                                                                                                  index: index + 1,
                                                                                                                                                                                                                                                                      dateKey
                                                                                                                                                                                                                                                                        };
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        function showTodayVerse() {
                                                                                                                                                                                                                                                                          const todayVerse = getTodayVerse();

                                                                                                                                                                                                                                                                            const reference = document.getElementById("reference");
                                                                                                                                                                                                                                                                              const reflection = document.getElementById("reflection");
                                                                                                                                                                                                                                                                                const today = document.getElementById("today");
                                                                                                                                                                                                                                                                                  const dayNumber = document.getElementById("day-number");

                                                                                                                                                                                                                                                                                    if (reference) {
                                                                                                                                                                                                                                                                                        reference.textContent = todayVerse.verse.reference;
                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                            if (reflection) {
                                                                                                                                                                                                                                                                                                reflection.textContent = todayVerse.verse.verse;
                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                    if (today) {
                                                                                                                                                                                                                                                                                                        today.textContent = todayVerse.dateKey;
                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                            if (dayNumber) {
                                                                                                                                                                                                                                                                                                                dayNumber.textContent = String(todayVerse.index).padStart(2, "0");
                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                  if (document.readyState === "loading") {
                                                                                                                                                                                                                                                                                                                    document.addEventListener("DOMContentLoaded", showTodayVerse);
                                                                                                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                                                                                                      showTodayVerse();
                                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                           }
                                                                                                                      
                                                                                      
                                                                                                                                                                                                                                                           