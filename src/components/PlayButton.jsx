import { useState, useEffect } from 'react';
// Certifique-se de que o caminho da imagem está correto
import loadingIcon from '../assets/carregamento.webp'; 

export default function PlayButton() {
    const [copied, setCopied] = useState(false);
    const [onlineCount, setOnlineCount] = useState(null); // Inicia como null
    const serverIp = "PLAY.AVALONRP.COM.BR";

    useEffect(() => {
        fetch('https://mc-api.co/v1/ping/play.avalonrp.com.br?icon=false')
            .then(response => response.json())
            .then(data => {
                // Simula um delay pequeno se quiser ver o loading (opcional), ou usa direto:
                if (data.players) {
                    setOnlineCount(data.players.online);
                }
            })
            .catch(error => {
                console.error("Erro ao buscar players:", error);
                setOnlineCount(0); // Em caso de erro, mostra 0 ou mantém null
            });
    }, []);

    const handleCopy = () => {
        navigator.clipboard.writeText(serverIp);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button 
            className="btn-play btn-server" 
            onClick={handleCopy} 
            title="Clique para copiar o IP"
        >
            <span className="ip-text">
                {copied ? "IP COPIADO!" : serverIp}
            </span>
            
            {/* Lógica do Loading:
                1. Se foi copiado, esconde tudo (fica limpo).
                2. Se não foi copiado e onlineCount é null -> Mostra Loading.
                3. Se não foi copiado e já carregou -> Mostra o número.
            */}
            {!copied && (
                onlineCount === null ? (
                    <img src={loadingIcon} alt="Carregando..." className="loading-spinner" />
                ) : (
                    <span className="player-count">{onlineCount}</span>
                )
            )}
        </button>
    );
}