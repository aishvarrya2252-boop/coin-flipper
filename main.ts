input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Scissors)
    basic.showIcon(IconNames.SmallDiamond)
    basic.showIcon(IconNames.Sword)
    basic.showIcon(IconNames.Target)
    if (Math.randomBoolean()) {
        basic.showIcon(IconNames.Skull)
    } else {
        basic.showIcon(IconNames.Snake)
    }
})
