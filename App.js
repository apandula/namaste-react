       
       
   /*
   
   <div id="parent">
     <h1> I'm h1 </h1>
     <h3> I'm h3 tag </h3>
     <div id = "child">
        <h1> I'm h1 </h1>
       <h3> I'm h3 tag </h3>
     </div>
 </div>

   */
 

 const parent = React.createElement(
        'div',
        { id : 'parent'},
        [   React.createElement(
            'div',
            {id: 'child 1'},
          [ React.createElement('h1', {}, "I'm h1 tag"),
            React.createElement('h3', {}, "I'm h3 tag")
          ]
          ),
          React.createElement(
            'div',
            {id: 'child 2'},
          [ React.createElement('h1', {}, "I'm h1 tag"),
            React.createElement('h3', {}, "I'm h3 tag") 
          ]
          )
        ]
        
 );



    //    const heading = React.createElement(
    //         "h1",
    //          {
    //             id : "header",
    //             act: 'xyz'
    //          },
    //          "hello  React !");

        //heading is an object
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(parent);