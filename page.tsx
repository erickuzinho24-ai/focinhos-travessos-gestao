"use client";
import { useEffect, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type Pet = { id: string; name: string; species_breed: string | null; tutor_name: string; };
type Booking = { id: string; service_type: string; pet_name: string; start_at: string; status: string; };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
let supabase: SupabaseClient | null = null;
if (url && key) supabase = createClient(url, key);

export default function Home() {
  const [tab,setTab] = useState("painel");
  const [pets,setPets] = useState<Pet[]>([]);
  const [bookings,setBookings] = useState<Booking[]>([]);
  const [name,setName] = useState("");
  const [breed,setBreed] = useState("");
  const [tutor,setTutor] = useState("");
  const [service,setService] = useState("Banho");
  const [petName,setPetName] = useState("");
  const [date,setDate] = useState("");
  const [status,setStatus] = useState("");
  const [connected,setConnected] = useState(false);

  async function load() {
    if (!supabase) return;
    const {data: p} = await supabase.from("pets").select("id,name,species_breed,tutor_name").order("created_at",{ascending:false});
    const {data: b} = await supabase.from("appointments").select("id,service_type,pet_name,start_at,status").order("start_at",{ascending:true}).limit(30);
    if (p) setPets(p as Pet[]);
    if (b) setBookings(b as Booking[]);
    setConnected(true);
  }
  useEffect(()=>{ load(); },[]);

  async function addPet(e: React.FormEvent) {
    e.preventDefault(); setStatus("");
    if (!supabase) { setStatus("Configure o Supabase no arquivo .env.local para salvar dados na nuvem."); return; }
    const {error} = await supabase.from("pets").insert({name, species_breed:breed, tutor_name:tutor});
    if (error) setStatus(error.message); else { setName("");setBreed("");setTutor("");setStatus("Animal cadastrado.");load(); }
  }
  async function addBooking(e: React.FormEvent) {
    e.preventDefault(); setStatus("");
    if (!supabase) { setStatus("Configure o Supabase no arquivo .env.local para registrar reservas reais."); return; }
    const {error} = await supabase.from("appointments").insert({service_type:service,pet_name:petName,start_at:new Date(date).toISOString(),status:"confirmed"});
    if (error) setStatus(error.message); else { setPetName("");setDate("");setStatus("Agendamento registrado.");load(); }
  }
  async function updateStatus(id:string, next:string) {
    if (!supabase) return;
    const {error} = await supabase.from("appointments").update({status:next}).eq("id",id);
    if(error) setStatus(error.message); else {setStatus("Status atualizado.");load();}
  }
  const hotelLimit=5, daycareLimit=3;
  return <main className="shell">
    <header><div className="brand"><span className="paw">🐾</span><div><b>FOCINHOS TRAVESSOS</b><small>GESTÃO PET</small></div></div><span className={connected?"pill ok":"pill"}>{connected?"Banco conectado":"Modo de configuração"}</span></header>
    <section className="hero"><div><p className="eyebrow">PAINEL DE GESTÃO</p><h1>Cuidado organizado.<br/>Rotina mais simples.</h1><p>Agenda, animais, hotel, creche e serviços em um só lugar.</p></div><div className="heroDog">🐕</div></section>
    <nav>{[["painel","Visão geral"],["agenda","Agenda"],["animais","Animais"],["reservas","Hotel e creche"]].map(([id,label])=><button key={id} className={tab===id?"active":""} onClick={()=>setTab(id)}>{label}</button>)}</nav>
    {status && <div className="notice">{status}</div>}
    {tab==="painel" && <><div className="cards"><article><small>HOTEL · CAPACIDADE</small><strong>{hotelLimit} cães</strong><span>Limite simultâneo configurado</span></article><article><small>CRECHE · CAPACIDADE</small><strong>{daycareLimit} cães/dia</strong><span>Limite diário configurado</span></article><article><small>ANIMAIS CADASTRADOS</small><strong>{pets.length}</strong><span>Registros na base de dados</span></article><article><small>AGENDAMENTOS</small><strong>{bookings.length}</strong><span>Próximos registros</span></article></div><section className="panel"><h2>Próximos agendamentos</h2>{bookings.length?bookings.slice(0,5).map(b=><div className="line" key={b.id}><div><b>{b.pet_name}</b><small>{b.service_type} · {new Date(b.start_at).toLocaleString("pt-BR")}</small></div><span className="status">{b.status}</span></div>):<p className="muted">Ainda não há agendamentos cadastrados.</p>}</section></>}
    {tab==="animais" && <div className="two"><section className="panel"><h2>Cadastrar animal</h2><form onSubmit={addPet}><label>Nome do cão<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Ex.: Thor"/></label><label>Raça<input value={breed} onChange={e=>setBreed(e.target.value)} placeholder="Ex.: Spitz Alemão"/></label><label>Nome do tutor<input required value={tutor} onChange={e=>setTutor(e.target.value)} placeholder="Responsável"/></label><button className="primary">Salvar cadastro</button></form></section><section className="panel"><h2>Animais cadastrados</h2>{pets.map(p=><div className="line" key={p.id}><div><b>{p.name}</b><small>{p.species_breed||"Raça não informada"} · {p.tutor_name}</small></div></div>)}{!pets.length&&<p className="muted">Nenhum animal cadastrado.</p>}</section></div>}
    {tab==="agenda" && <div className="two"><section className="panel"><h2>Novo agendamento</h2><form onSubmit={addBooking}><label>Serviço<select value={service} onChange={e=>setService(e.target.value)}><option>Banho</option><option>Tosa</option><option>Banho e tosa</option><option>Passeio</option><option>Adestramento</option></select></label><label>Nome do cão<input required value={petName} onChange={e=>setPetName(e.target.value)} placeholder="Nome do animal"/></label><label>Data e horário<input required type="datetime-local" value={date} onChange={e=>setDate(e.target.value)}/></label><button className="primary">Registrar agendamento</button></form><p className="muted">MVP inicial: esta tela registra o agendamento. A validação automática de conflitos de horários será adicionada na próxima etapa.</p></section><section className="panel"><h2>Agenda cadastrada</h2>{bookings.map(b=><div className="line" key={b.id}><div><b>{b.pet_name}</b><small>{b.service_type} · {new Date(b.start_at).toLocaleString("pt-BR")}</small></div><select value={b.status} onChange={e=>updateStatus(b.id,e.target.value)}><option value="confirmed">Confirmado</option><option value="pending">Pendente</option><option value="completed">Concluído</option><option value="cancelled">Cancelado</option></select></div>)}{!bookings.length&&<p className="muted">Sem registros.</p>}</section></div>}
    {tab==="reservas" && <div className="two"><section className="panel"><h2>Capacidade definida</h2><div className="capacity"><b>Hotel</b><strong>5</strong><span>cães simultâneos</span></div><div className="capacity"><b>Creche</b><strong>3</strong><span>cães por dia</span></div><p className="muted">As solicitações de hotel e creche devem passar por aprovação administrativa. O bloqueio efetivo de vagas e a prevenção de excesso serão implementados no módulo de reservas.</p></section><section className="panel"><h2>Solicitações</h2><p className="muted">O portal dos tutores e o fluxo de aprovação serão conectados após a configuração de autenticação e permissões.</p></section></div>}
    <footer><b>Focinhos Travessos</b><span>WhatsApp comercial: 32 99961-6388</span><small>Protótipo de implementação · dados reais exigem configuração do banco e acesso de usuários.</small></footer>
  </main>;
}
