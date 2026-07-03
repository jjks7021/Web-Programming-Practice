/**
 * multiply.js
 * 
 * 웹 워커(Web Worker)용 백그라운드 스크립트 파일입니다.
 * 메인 스레드의 UI 렌더링을 방해하지 않고 백그라운드 스레드에서 비동기로 곱셈 연산을 수행합니다.
 */

// 1. 메인 스레드로부터 데이터 전송 이벤트(message)가 들어오면 실행될 핸들러를 등록합니다.
onmessage = function(event) {
  // 2. 전달된 이벤트 객체(event.data)에서 숫자를 추출합니다.
  // 메인 스레드에서 { num1: x, num2: y } 형태로 보낸 데이터를 받아옵니다.
  const data = event.data;
  const num1 = data.num1;
  const num2 = data.num2;

  // 3. 두 숫자의 곱을 계산합니다.
  const multiplicationResult = num1 * num2;

  // 4. 연산 완료 후 결과를 postMessage()를 호출해 다시 메인 스레드로 송신합니다.
  // 이 결과값은 메인 스레드의 worker.onmessage 이벤트 핸들러로 전달됩니다.
  postMessage(multiplicationResult);
};
