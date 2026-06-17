import "./index.scss"

function App(){
    return(
        <div className="app">
            <nav className="navbar">
                <h1>CloudApp</h1>
                <button>Login</button>
            </nav>
            <section className="hero">
                <h1>Build scss application</h1>
                <p>Simple React and scss project for beginers</p>
                <button>
                    Get start
                </button>
            </section>
            <section className="Cards">
                <div className="Card">
                    <h2>Fast</h2>
                    <p>Very fast web</p>
                </div>
                <div className="Card">
                    <h2>Secure</h2>
                    <p>Safe and secure web</p>
                </div>
                <div className="Card">
                    <h2>Easy</h2>
                    <p>Eays to use it</p>
                </div>
            </section>
        </div>
    )
}
export default Index;