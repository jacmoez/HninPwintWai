
<!-- 
    login =>
    [][] -> (programming java ,python) -> db
    API  ->

    Web [][] -> (programming java ,python) -> db
    Ap  [][] -> (programming java ,python) -> db
    Desktop [][] -> (programming java ,python) -> db

    [][]->programming -> API -> DB
  -->

  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
  </head>
  <body>
    <script>
        // let , var , const
        let a=10;
        console.log(a) ;
        a=100; // reassign
        console.log(100);
        // +,-,*,%,/
        let num1="10";let num2=20;let num3=5;
        console.log(num1+num2+num3);// concatination operator(string+)
        console.log(num2+num1+num3);
        console.log(num2+num3+num1);// add

        console.log(num1-num2-num3);
        console.log(num2-num1-num3);
        console.log(num2-num3-num1);

        console.log(num1*num2*num3);
        console.log(num2*num1*num3);
        console.log(num2*num3*num1);

        let num=100;
        console.log(typeof(num));
        let c=3.5;
        console.log(typeof(c));

        let h='Hello';
        console.log(typeof(h))

        let con=true;
        console.log('condition is',con)// condition is 
        console.log(`condition is ${con}`)
        console.log('Hello\nJS\nReact Js =>           is used for UI(frontend)')
        console.log(`Hello
    JS
            React =>            Js is used for UI(frontend) ${con}`)

    console.log('--------------------------------')
    // Arithmetic => +,-,*,/,% ,++,--(uniary) ,a++
    // Assignment operator => =, += ,*=,/=,%=
    // Comparison / Relational =>  <,>,<=,>=,==,!=
    // Logical Operator => &&, || , !
    // ??
    // ?.
    let value=null;// null / underfined
    console.log(value??0+20);
    console.log(value??2);

    let user={profile:{name:'HI'}};
    console.log(user.email??'a@email.com');
    console.log(user?.profile.name)
    console.log(user?.address?.name)

    let obj={
        name:'Phone',
        price:300,
        count:200,
        discount:2,
        1:'one'
    };
    console.log(obj.name);
    console.log(obj['name']);

    console.log(obj[1])

    console.log(`Phone : 
    Name : ${obj.name}
    Price : ${obj.price}
    Discount : ${obj['discount']}
    One : ${obj[1]}`)


        

    </script>
  </body>
  </html>
