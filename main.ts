function moveServo2 (startAngle: number, targetAngle: number, delay: number) {
    for (let index = 0; index <= Math.abs(targetAngle - startAngle); index++) {
        if (targetAngle >= startAngle) {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, startAngle + index)
        } else {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, startAngle - index)
        }
        basic.pause(delay)
    }
}
radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
    if (receivedNumber == 0) {
        moveServo2(90, 160, 20)
        basic.pause(500)
        moveServo2(160, 20, 20)
        basic.pause(500)
        moveServo2(20, 90, 20)
    }
    if (receivedNumber == 1) {
        moveServo3(90, 160, 20)
        basic.pause(500)
        moveServo3(160, 20, 20)
        basic.pause(500)
        moveServo3(20, 90, 20)
    }
})
function moveServo3 (startAngle: number, targetAngle: number, delay: number) {
    for (let index = 0; index <= Math.abs(targetAngle - startAngle); index++) {
        if (targetAngle >= startAngle) {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo3, startAngle + index)
        } else {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo3, startAngle - index)
        }
        basic.pause(delay)
    }
}
radio.setGroup(1)
kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, 90)
kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo3, 90)
