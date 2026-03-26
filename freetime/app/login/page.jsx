import Image from "next/image"; 
import TextField from "../components/TextField";
import Button from "../components/Button";

export default function Login() {
    return (
      <>
        <div className="min-h-screen flex items-center justify-center bg-yellow-600">
          <div className="card flex flex-col justify-center items-center">
            <Image src={"/logo.png"} width={100} height={100} alt="logo" loading="eager"/>
            <h1 className="text-center font-bold text-lg">Log in</h1>
            <form> 
                <TextField label="Email" type="text" id="email"/>
                <TextField label="Username" type="text" id="username"/>
                <TextField label="Password" type="password" id="password"/>
                <Button text="Log In"/>
            </form>
          </div>
        </div>
      </>
    ); 
}