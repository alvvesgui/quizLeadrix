"use client"

import React, { useState } from "react"
import Image from "next/image"
import { CheckCircle, Circle, BarChart3, Target, Cpu, Users } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface FormData {
  name: string
  email: string
  whatsapp: string
  companyName: string
}

interface Answers {
  [key: number]: boolean
}

interface MaturityLevel {
  level: string
  range: string
  color: string
  icon: string
  description: string
  recommendation: string
  solution: string
}

const CXMaturityQuiz = () => {
  const [currentSection, setCurrentSection] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [showResults, setShowResults] = useState(false)
  const [showForm, setShowForm] = useState(true)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    whatsapp: "",
    companyName: "",
  })
  const [isSending, setIsSending] = useState(false)

  const sections = [
    {
      title: "Estratégia",
      icon: <Target className="w-6 h-6" />,
      questions: [
        "A adoção de IA está integrada ao planejamento estratégico da empresa?",
        "Existem metas claras ligadas a ganhos de eficiência, redução de custos ou aumento de receita com IA?",
        "As lideranças participam de forma ativa na definição de projetos de IA?",
      ],
    },
    {
      title: "Processos",
      icon: <BarChart3 className="w-6 h-6" />,
      questions: [
        "Os processos críticos da empresa estão mapeados e documentados?",
        "Há indicadores confiáveis que permitam medir desempenho e apoiar decisões?",
        "As áreas seguem fluxos padronizados ou existem variações grandes entre equipes/unidades?",
      ],
    },
    {
      title: "Dados",
      icon: <Cpu className="w-6 h-6" />,
      questions: [
        "Os dados da empresa estão organizados, integrados e acessíveis para análise?",
        "Existe histórico de dados suficiente para treinar ou alimentar soluções de IA?",
        "Há práticas de governança de dados (qualidade, segurança, atualização) implementadas?",
      ],
    },
    {
      title: "Cultura",
      icon: <Users className="w-6 h-6" />,
      questions: [
        "A equipe entende os conceitos básicos de IA e como eles se aplicam ao negócio?",
        "Existe abertura para testar novas tecnologias e aprender com erros controlados?",
        "A inovação é incentivada, recompensada e vista como prioridade estratégica?",
      ],
    },
  ]

  const maturityLevels: MaturityLevel[] = [
    {
      level: "REATIVO",
      range: "0-3 SIM",
      color: "from-red-500 to-red-600",
      icon: "🔴",
      description:
        "Sua empresa está no modo reativo: atua resolvendo problemas quando eles aparecem, mas ainda não possui processos, dados ou cultura prontos para tirar valor real da IA.",
      recommendation:
        "Fundamentos de IA aplicada aos negócios + Mapeamento de processos e indicadores + Cultura de inovação básica.",
      solution:
        "Agentes Office Nível 1 para automação de rotinas simples e geração de relatórios básicos, com implantação plug-and-play.",
    },
    {
      level: "ESTRUTURADO",
      range: "4-6 SIM",
      color: "from-yellow-500 to-yellow-600",
      icon: "🟡",
      description:
        "Sua empresa já possui processos definidos e alguns dados organizados, mas carece de integração, governança e mentalidade para capturar todo o potencial da IA.",
      recommendation:
        "Governança e integração de dados + Aplicações práticas de IA em processos + Gestão de mudança organizacional.",
      solution: "Agente de Gestão com dashboards preditivos e relatórios acionáveis, conectado aos dados existentes.",
    },
    {
      level: "OTIMIZADO",
      range: "7-9 SIM",
      color: "from-green-500 to-green-600",
      icon: "🟢",
      description:
        "A IA já pode atuar de forma mais estratégica na sua empresa, mas o próximo passo é transformar ganhos pontuais em diferenciais competitivos sustentáveis.",
      recommendation:
        "Modelos avançados de IA + Desenvolvimento de novos produtos/serviços com IA + Estratégias de diferenciação competitiva.",
      solution:
        "Agentes BI personalizados para integrar dados, gerar insights e suportar decisões estratégicas em tempo real.",
    },
    {
      level: "TRANSFORMADOR",
      range: "10-12 SIM",
      color: "from-blue-500 to-blue-600",
      icon: "🔵",
      description:
        "Sua empresa já está pronta para usar IA como motor central da estratégia, criar novos modelos de negócio e influenciar seu mercado.",
      recommendation:
        "Escala e governança de IA corporativa + Inovação disruptiva com IA + Posicionamento de mercado como referência.",
      solution:
        "Plataforma escalável com integração a sistemas legados e squads híbridos para criação e lançamento rápido de novos negócios.",
    },
  ]

  const setGlobalAnswer = (globalIndex: number, value: boolean) => {
    setAnswers((prev: Answers) => ({
      ...prev,
      [globalIndex]: value,
    }))
  }

  const getScore = () => {
    return Object.values(answers).filter((answer) => answer === true).length
  }

  const getMaturityLevel = (): MaturityLevel => {
    const score = getScore()
    if (score <= 3) return maturityLevels[0]
    if (score <= 6) return maturityLevels[1]
    if (score <= 9) return maturityLevels[2]
    return maturityLevels[3]
  }

  const canProceed = () => {
    const questionsCount = sections[currentSection].questions.length
    const sectionStart = currentSection * questionsCount
    const sectionEnd = sectionStart + questionsCount
    for (let i = sectionStart; i < sectionEnd; i++) {
      if (answers[i] === undefined) return false
    }
    return true
  }

  const nextSection = async () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1)
    } else {
      const allQuestions = sections.flatMap((section) => section.questions)
      const answersArray = allQuestions.map((question, index) => {
        return answers[index] === true ? "SIM" : "NÃO"
      })

      const payload = {
        date: new Date().toISOString(),
        name: formData.name,
        email: formData.email,
        whatsapp: formData.whatsapp,
        companyName: formData.companyName,
        answers: answersArray,
        score: getScore(),
        maturityLevel: getMaturityLevel().level,
      }

      await sendResultsToSheet(payload)
      setShowResults(true)
    }
  }

  const restartQuiz = () => {
    setCurrentSection(0)
    setAnswers({})
    setShowResults(false)
    setShowForm(true)
    setFormData({ name: "", email: "", whatsapp: "", companyName: "" })
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev: FormData) => ({ ...prev, [id]: value }))
  }

  async function sendResultsToSheet(data: {
  date: string
  name: string
  email: string
  whatsapp: string
  companyName: string
  answers: string[]
  score: number
  maturityLevel: string
}) {

  setIsSending(true);
  try {
    // AQUI: A URL agora aponta para a sua própria API de proxy
    await fetch("/api/proxyGoogleScript", {
      method: "POST",
      // Removemos 'no-cors' pois estamos fazendo uma chamada interna
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch (error) {
    console.error("Erro ao enviar para o Google Sheets:", error);
  } finally {
    setIsSending(false);
  }
}

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsSending(false)
    setShowForm(false)
  }

  if (showForm) {
    return (
      <div className="min-h-screen bg-white p-4 flex flex-col items-center justify-center">
        <div className="max-w-4xl mx-auto w-full">
          {/* Header section */}
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-6 mb-12 px-4">
            <Image
              src="/LOGO_LEADRIX.png"
              alt="Logo Leadrix"
              width={150}
              height={40}
              className="h-10 w-auto flex-shrink-0"
            />
            <p className="text-gray-800 text-lg md:text-xl font-medium text-center md:text-left max-w-2xl leading-relaxed">
              IA pode ser vantagem competitiva ou só mais uma moda cara. Responda o quiz e descubra em minutos em qual
              lado sua empresa está.
            </p>
          </div>

          {/* Form card with light gray background */}
          <Card className="w-full max-w-md mx-auto bg-[#f5f5f5] border-0 shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Informe seus dados</h2>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-700 font-medium">
                    Nome
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">
                    E-mail
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="text-gray-700 font-medium">
                    WhatsApp (com DDD)
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    value={formData.whatsapp}
                    onChange={handleFormChange}
                    required
                    className="border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-gray-700 font-medium">
                    Nome da empresa
                  </Label>
                  <Input
                    id="companyName"
                    type="text"
                    value={formData.companyName}
                    onChange={handleFormChange}
                    required
                    className="border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 transition-colors"
                >
                  {isSending ? "Iniciando..." : "Iniciar Quiz"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (showResults) {
    const score = getScore()
    const maturityLevel = getMaturityLevel()

    return (
      <div className="min-h-screen bg-white p-4">
        <div className="max-w-4xl mx-auto">
          {/* Logo header */}
          <div className="text-center mb-8">
            <Image src="/LOGO_LEADRIX.png" alt="Logo Leadrix" width={200} height={60} className="mx-auto h-16 w-auto" />
          </div>

          {/* Main result card */}
          <Card className="bg-[#f5f5f5] border-0 shadow-lg mb-6">
            <CardContent className="p-8 text-center">
              <div
                className={`inline-block px-6 py-3 bg-gradient-to-r ${maturityLevel.color} rounded-full text-white text-xl font-bold mb-4`}
              >
                <span className="text-2xl mr-2">{maturityLevel.icon}</span>
                {maturityLevel.level}
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{score}/12</div>
              <p className="text-gray-600 text-lg mb-6">({maturityLevel.range})</p>
              <p className="text-gray-800 text-base leading-relaxed mb-4 max-w-3xl mx-auto">
                {maturityLevel.description}
              </p>
              <div className="bg-white rounded-lg p-4 mt-6">
                <p className="text-gray-800 text-base leading-relaxed">
                  <span className="font-semibold">Foco de Desenvolvimento:</span> {maturityLevel.recommendation}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Dimension analysis card */}
          <Card className="bg-[#f5f5f5] border-0 shadow-lg mb-6">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Análise por Dimensão</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {sections.map((section, sectionIndex) => {
                  const sectionScore = [0, 1, 2].reduce((acc, questionIndex) => {
                    const globalIndex = sectionIndex * 3 + questionIndex
                    return acc + (answers[globalIndex] ? 1 : 0)
                  }, 0)

                  return (
                    <div key={sectionIndex} className="text-center p-6 bg-white rounded-lg shadow-sm">
                      <div className="flex justify-center mb-3 text-gray-700">{section.icon}</div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm">{section.title}</h4>
                      <div className="text-3xl font-bold text-gray-900">{sectionScore}/3</div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* CTA card */}
          <Card className="bg-[#f5f5f5] border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lidere seu mercado com IA</h3>
              <p className="text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto text-lg">
                Unindo inteligência artificial, automação, visão estratégica de negócios e desenvolvimento humano para
                gerar impacto real e mensurável em seus resultados.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={restartQuiz}
                  className="px-8 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors"
                >
                  Refazer quiz
                </Button>
                <Button
                  onClick={() => window.open("https://www.leadrix.com.br/", "_blank")}
                  className="px-8 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors"
                >
                  Fale com a Leadrix
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-4xl mx-auto">
        {/* Logo header */}
        <div className="text-center mb-8">
          <Image src="/LOGO_LEADRIX.png" alt="Logo Leadrix" width={150} height={40} className="mx-auto h-10 w-auto" />
        </div>

        {/* Progress section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-gray-700">
              Seção {currentSection + 1} de {sections.length}
            </span>
            <span className="text-sm text-gray-700">
              {(((currentSection + 1) / sections.length) * 100).toFixed(0)}% Completo
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gray-900 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Questions card */}
        <Card className="bg-[#f5f5f5] border-0 shadow-lg">
          <CardContent className="p-8">
            {/* Section header */}
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                {React.cloneElement(sections[currentSection].icon, {
                  className: "w-6 h-6 text-white",
                })}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{sections[currentSection].title}</h3>
            </div>

            {/* Questions */}
            <div className="space-y-8">
              {sections[currentSection].questions.map((question, questionIndexInSection) => {
                const globalQuestionIndex =
                  currentSection * sections[currentSection].questions.length + questionIndexInSection
                const answer = answers[globalQuestionIndex]

                return (
                  <div key={globalQuestionIndex} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                    <h4 className="text-lg md:text-xl font-medium text-gray-900 mb-6 leading-relaxed">
                      {globalQuestionIndex + 1}. {question}
                    </h4>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        type="button"
                        onClick={() => setGlobalAnswer(globalQuestionIndex, true)}
                        className={`flex items-center justify-center px-8 py-4 rounded-lg font-medium transition-all text-lg ${
                          answer === true
                            ? "bg-black text-white shadow-md"
                            : "bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                      >
                        {answer === true ? (
                          <CheckCircle className="w-5 h-5 mr-2" />
                        ) : (
                          <Circle className="w-5 h-5 mr-2" />
                        )}
                        SIM
                      </button>
                      <button
                        type="button"
                        onClick={() => setGlobalAnswer(globalQuestionIndex, false)}
                        className={`flex items-center justify-center px-8 py-4 rounded-lg font-medium transition-all text-lg ${
                          answer === false
                            ? "bg-black text-white shadow-md"
                            : "bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                      >
                        {answer === false ? (
                          <CheckCircle className="w-5 h-5 mr-2" />
                        ) : (
                          <Circle className="w-5 h-5 mr-2" />
                        )}
                        NÃO
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-10">
              <Button
                onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                disabled={currentSection === 0}
                variant="outline"
                className="w-full sm:w-auto px-8 py-3 border-2 border-black text-black hover:bg-black hover:text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-black"
              >
                Anterior
              </Button>
              <Button
                onClick={nextSection}
                disabled={!canProceed()}
                className="w-full sm:w-auto px-8 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentSection === sections.length - 1 ? "Ver Resultado" : "Próxima Seção"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default CXMaturityQuiz
