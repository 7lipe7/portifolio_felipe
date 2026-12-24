import React from 'react'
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
import '../pages/style/Info.css'

const Info = () => {
  const habilidades = [
    { nome: 'React', img: react },
    { nome: 'PHP', img: php },
    { nome: 'MySQL', img: mySql },
    { nome: 'Node.js', img: node },
    { nome: 'JavaScript', img: js },
    { nome: 'TypeScript', img: Ts },
    { nome: 'C++', img: c },
    { nome: 'Python', img: py },
    { nome: 'Prisma', img: prisma },
    { nome: 'Java', img: java },
    { nome: 'Git', img: git },
    { nome: 'PostgreSQL', img: postgresql },
    { nome: 'Figma', img: figma },
    { nome: 'Docker', img: docker },
  ]

  return (
    <section className="skills-section" id="habilidades">
      <div className="skills-intro">
        <span className="section-label">Habilidades</span>
        <h2>Minhas <span>ferramentas</span></h2>
        <p>
          Trabalho com uma stack moderna focada em JavaScript e TypeScript,
          construindo interfaces com React e APIs com Node.js e PHP. Tenho
          experiência com bancos de dados relacionais (MySQL, PostgreSQL),
          ORM Prisma e ferramentas como Docker e Figma.
        </p>
      </div>

      <div className="skills-list">
        {habilidades.map((skill) => (
          <div key={skill.nome}>
            <img src={skill.img} alt={skill.nome} loading="lazy" />
            {skill.nome}
            <span>Stack</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Info
