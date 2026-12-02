import React from 'react'
import './style/Info.css'
import react from '../assets/icons8-reagir-96.png'
import php from '../assets/icons8-logo-php-96.png'
import mySql from '../assets/icons8-meu-sql-96.png'
import node from '../assets/icons8-nodejs-96.png'
import c from '../assets/icons8-c++-96.png'
import py from '../assets/icons8-python-96.png'
import prisma from '../assets/icons8-prisma-orma-96.png'
import java from '../assets/icons8-logo-java-coffee-cup-96.png'
import js from '../assets/icons8-javascript-96.png'
import Ts from '../assets/Typescript_logo_2020.svg.webp'
import git from '../assets/icons8-git-96.png'
import postgresql from '../assets/icons8-postgreesql-96.png'
import docker from '../assets/docker.png'
import figma from '../assets/figma.png'





const Info = () => {
  return (
    <section className="info" id="habilidades">
      <div className="containerr">

        <h4 className="section-title">Sobre mim</h4>

        <div className="content-wrapper">
          <div className="apresent">
            <h2>
              Transformo ideias em{" "}
              <span className="highlight">experiências</span> digitais
            </h2>
            <hr />
            <div className="btn-tec">
              <div className="box-btn">
                <div className="fig">
                  <button type="button">React</button>
                  <img src={react} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>


              </div>

              <div className="box-btn">
                <div className="fig">
                  <button type="button">php</button>
                  <img src={php} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>




              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">mysql</button>
                  <img src={mySql} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>



              </div>

              <div className="box-btn">
                <div className="fig">
                  <button type="button">javaScript</button>
                  <img src={js} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>

              <div className="box-btn">
                <div className="fig">
                  <button type="button">typeScript</button>
                  <img src={Ts} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>



              <div className="box-btn">
                <div className="fig">
                  <button type="button">nodeJS</button>
                  <img src={node} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>


              <div className="box-btn">
                <div className="fig">
                  <button type="button">c++</button>
                  <img src={c} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>


              <div className="box-btn">
                <div className="fig">
                  <button type="button">python</button>
                  <img src={py} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">prisma.js</button>
                  <img src={prisma} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">java</button>
                  <img src={java} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">git</button>
                  <img src={git} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">postgresql</button>
                  <img src={postgresql} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">figma</button>
                  <img src={figma} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
              <div className="box-btn">
                <div className="fig">
                  <button type="button">docker</button>
                  <img src={docker} style={{ width: '50px', margin: '0 auto' }} alt="" />
                </div>
              </div>
            </div>
          </div>


          <div className="text">
            <h2>Quem sou eu</h2>
            <p>
              Desenvolvedor Web em formação, com experiência prática no desenvolvimento de aplicações full stack, utilizando React para construção de interfaces e Node.js e PHP no desenvolvimento de APIs e funcionalidades de back-end.
            </p>
            <p>
              Ao longo dos meus projetos, desenvolvi funcionalidades como autenticação de usuários, integração com APIs REST e gerenciamento de dados, buscando soluções seguras, eficientes e bem estruturadas.
            </p>

            <p>
              Tenho experiência com bancos de dados relacionais, como MySQL e PostgreSQL, além de ferramentas como Prisma e Supabase. Estou constantemente aprimorando minhas habilidades e aplicando boas práticas de desenvolvimento para construir aplicações organizadas, escaláveis e de fácil manutenção.
            </p>



          </div>
        </div>


      </div>
      

    </section>
  )
}

export default Info
