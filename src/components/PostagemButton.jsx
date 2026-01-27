

export default function PostagemButton() {
    const serverIp = "MAIS POSTAGENS";

    const handleCopy = () => {
       window.location.href = "/postagens";
    };

    return (
        <button 
            className="btn-play btn-postagem" 
            onClick={handleCopy}
            title="Clique para copiar o IP"
        >
           {serverIp}
        </button>
    );
}