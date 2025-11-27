import React from 'react';
import Game from './Game';

export default function App(){
  return (
    <div className="app">
      <div className="container">
        <h2 style={{margin:0}}>Jogo da Velha</h2>
        <Game />
        <div className="small">Feito para a atividade - envie o repositório no Classroom</div>
      </div>
    </div>
  );
}
