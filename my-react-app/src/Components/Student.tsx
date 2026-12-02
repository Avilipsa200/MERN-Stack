
type StudentProps = {
    name: string;
    age: number;
    city: string;
};
function Student({name, age,city}:StudentProps) {
    return (
        <div>
            <h1>Student Component</h1> 
            <p>This is the Student component.</p>
            <h3>Name: {name}</h3>
            <h4>Age: {age}</h4>
            <h5>City: {city}</h5>

        </div>
    );
}
export default Student;