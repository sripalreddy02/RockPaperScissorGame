 let score=JSON.parse(localStorage.getItem('score')) ||{
                wins:0,
                loses:0,
                tie:0
            };
            document.querySelector("#js-scores").innerHTML=`Wins:${score.wins} Loses:${score.loses} Tie:${score.tie}`;

            /*if(!score){

                score={

             wins:0,

                loses:0,

                tie:0

                };

            } 

            */

        function playGame(playerMove){
            let result='';
            const choice=computerChoice();

            if(playerMove==='Rock'){
                if(choice==='Rock'){
                    result='Tie'
                }else if(choice==='Paper'){
                    result='Computer Win'
                }else if(choice==='Scissor'){
                    result='You Win'
                }
            }else if(playerMove==='Paper'){
                if(choice==='Rock'){
                    result='You Win'
                }else if(choice==='Paper'){
                    result='Tie'
                }else if(choice==='Scissor'){
                    result='Computer Win'
                }

            }else if(playerMove==='Scissor'){
                if(choice==='Rock'){
                    result='Computer Win'
                }else if(choice==='Paper'){
                    result='You Win'
                }else if(choice==='Scissor'){
                    result='Tie'
                }

            }

            if(result==="You Win"){
                score.wins+=1;
            }else if(result==="Computer Win"){
                score.loses+=1;
            }else if(result==="Tie"){
                score.tie+=1;
            }
            localStorage.setItem('score',JSON.stringify(score));
            document.querySelector("#js-win").innerHTML=`${result} `;
            document.querySelector("#js-result").innerHTML=`You
            <img src="./images/${playerMove}.png" alt="" class="images">
            <img src="./images/${choice}.png" alt="" class="images">
            Computer`;
            updateScore();
            /*alert(`your choice is ${playerMove}.Computer choice is ${choice}.${result}

            Wins:${score.wins} Loses:${score.loses} Tie:${score.tie}`);

            */

        }


        function computerChoice(){

            let choice="";
          const ran=Math.random();
            if(ran>=0 && ran<(1/3)){
                choice='Rock';
            }else if(ran>=(1/3) && ran<(2/3)){
                choice='Paper';
            }else{
                choice='Scissor';
            }
            return choice;
        }

        function updateScore(){

            document.querySelector("#js-scores").innerHTML=`Wins:${score.wins} Loses:${score.loses} Tie:${score.tie}`;

        }

