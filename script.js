const socket = new SockJS("http://localhost:8080/ws");
const stompClient = Stomp.over(socket);

stompClient.connect(
    {
        Authorization: "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJkZWphbiIsImlhdCI6MTc4MjUwNDg3NywiZXhwIjoxNzgyNTkxMjc3fQ.KjfOjtggFoV82ku-MkAJbatkc804TXI0dUsIsuZX5cCLucLb2gwrajGjNm-1U7ak"
    },
    function (frame) {
        console.log("Connected:", frame);

        // subscribe after connect
        stompClient.subscribe("/user/queue/messages", function (msg) {
            console.log("Received:", JSON.parse(msg.body));
        });
    }
);