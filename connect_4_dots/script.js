var player1 = prompt("Player one : Enter your name, and your color will be red");
player1color = 'rgb(225, 17, 17)';


var player2 = prompt("Player one : Enter your name, and your color will be blue");
player2color = 'rgb(5, 173, 251)';


var game0n = true;
var table = $('table tr');


function reportWin(rowNum,colNum) {
        console.log("You won starting at this row,col");
        console.log(rowNum);
        console.log(colNum);

}

function changeColor(rwoIndex,colIndex,color){
    return table.eq(rwoIndex).find('td').eq(colIndex).find('button').css('backgrgound-color',color);
}

function returnColor(rwoIndex,colIndex){
    return table.eq(rwoIndex).find('td').eq(colIndex).find('button').css('backgrgound-color');
}


function bottomColor(colIndex){
    var colorReport = returnColor(5,colIndex);
    for(var row = 5; row > -1; row--){
        colorReport = returnColor(row,colIndex)
        if (colorReport === 'rgb(240, 248, 255)'){
            return row
        }
    }
}

function colorMatchCheck (one,two,three,four){
    return (one === two && one === three && one === four && one !== 'rgb(240,248,255)' && one !== undefined)
}




function horizontalWinCheck(){
    for(var row=0; row<6; row++){
        for(var col=0; col<4; col++){
            if (colorMatchCheck(returnColor(row,col), returnColor(row,col+1), returnColor(row,col+2), returnColor(row,col+3))){
                console.log('horiz')
                reportWin(row,col);
                return true;

            }else{
                continue;
            }
        }
    }
}


function verticalWinCheck(){
    for(var col=0; col<7; col++){
        for(var row=0; row<3; row++){
            if (colorMatchCheck(returnColor(row,col), returnColor(row+1,col), returnColor(row+2,col))){
                console.log('vertical')
                reportWin(row,col);
                return true;

            }else{
                continue;
            }
        }
    }
}



function diagoncalWinCheck(){
    for(var col=0; col<5; col++){
        for(var row=0; row<7; row++){
            if (colorMatchCheck(returnColor(row,col), returnColor(row+1,col+1), returnColor(row+2,col+2), returnColor(row+3,col+3))){
                console.log('diag')
                reportWin(row,col);
                return true;

            }else if (colorMatchCheck(returnColor(row,col), returnColor(row-1,col+1), returnColor(row-2,col+2), returnColor(row-3,col+3))){
                console.log('diag')
                reportWin(row,col);
                return true;
        }else{
            continue;
        }
    }
}
}





var currentPlayer = 1;
var currentName= player1;
var currentColor = player1color;

$('h3').text(player1+"it is your turn to pick an circle!!")


$('.board button').on('click',function(){
    var col = $(this).closest('td').index();

    var bottomAvail = bottomColor(col);

    changeColor(bottomAvail,col,currentColor);


    if (horizontalWinCheck() || verticalWinCheck() || diagoncalWinCheck()){
        $('h1').text(currentName+"You have Won")
        $('h3').fadeOut('fast');
        $('p').fadeOut('fast');
    }

    currentPlayer = currentPlayer * -1;

    if (currentPlayer === 1){
        currentName = player1;
        $('h3').text(currentName+"it is your turn.");
        currentColor = player1color

    }else{
        currentName = player2;
        $('h3').text(currentName+"it is your turn.");
        currentColor = player2color;
    }
})