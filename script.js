function Title() {
    return React.createElement('h1', 
    {className: "title"},
    'Hello World');
}


ReactDOM.createRoot(document.getElementById('root')).render(Title());