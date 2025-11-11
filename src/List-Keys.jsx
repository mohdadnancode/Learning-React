
function List (){
    const fruits = ['apple', 'orange', 'banana', 'cherry'];
    const listItems = fruits.map((fruit,index) => <li key={index}>{fruit}</li>);

    return(
        <ol>{listItems}</ol>
    );
}
export default List;