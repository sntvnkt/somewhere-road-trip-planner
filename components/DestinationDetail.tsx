'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock3, Heart, MapPin, X } from 'lucide-react';
import { places, type Place } from '@/lib/data';
import type { Trip } from '@/lib/planner';

type Props = { place: Place; favourites: string[]; trips: Trip[]; activeTrip: Trip | null; onClose: () => void; onSelect: (id:string) => void; onToggle: (id:string) => void; onAdd: (tripId:string, day:number, placeId:string) => void; onPlan: () => void; onMap: (id:string) => void };
export default function DestinationDetail({place, favourites, trips, activeTrip, onClose, onSelect, onToggle, onAdd, onPlan, onMap}: Props) {
 const dialog = useRef<HTMLDialogElement>(null);
 const available = activeTrip ? [activeTrip, ...trips.filter(t=>t.id!==activeTrip.id)] : trips;
 const [tripId,setTripId] = useState(available[0]?.id || '');
 const [day,setDay] = useState(0);
 const [added,setAdded] = useState('');
 const selected = available.find(t=>t.id===tripId);
 const related = places.filter(p=>p.id!==place.id && p.category===place.category).slice(0,3);
 useEffect(()=>{const el=dialog.current;if(!el)return; const previous=document.activeElement as HTMLElement | null; el.showModal(); return ()=>{el.close();previous?.focus();};},[]);
 useEffect(()=>{setAdded(''); dialog.current?.scrollTo({top:0});},[place.id]);
 return <dialog className="destination-dialog" ref={dialog} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}} aria-labelledby="destination-title">
  <button className="detail-close" onClick={onClose} aria-label="Close destination details"><X size={20}/></button>
  <div className="detail-image" role="img" aria-label={`Editorial image for ${place.name}`} style={{backgroundImage:`linear-gradient(180deg,transparent 45%,rgba(20,37,29,.25)),url("${place.image}")`}}><span>{place.category}</span></div>
  <div className="detail-content"><div className="eyebrow terracotta">A LITTLE BLACK BOOK · {place.category.toUpperCase()}</div><h2 id="destination-title">{place.name}</h2><div className="detail-meta"><span><MapPin size={15}/>{place.location}</span><span><Clock3 size={15}/>{place.duration}</span></div><p>{place.description}</p><div className="detail-why"><strong>WHY GO</strong><p>{place.why}</p></div><div className="detail-actions"><button className="button outline" aria-pressed={favourites.includes(place.id)} onClick={()=>onToggle(place.id)}><Heart size={16} fill={favourites.includes(place.id)?'currentColor':'none'}/>{favourites.includes(place.id)?'Saved to favourites':'Save this place'}</button><button className="text-link" onClick={()=>onMap(place.id)}><MapPin size={16}/> Find on illustrated map</button></div>
  <div className="detail-add"><h3>Add to your itinerary</h3>{available.length ? <><div className="detail-selects"><label>Trip<select value={tripId} onChange={e=>{setTripId(e.target.value);setDay(0);setAdded('');}}>{available.map(t=><option key={t.id} value={t.id}>{t.name || 'Untitled trip'}</option>)}</select></label><label>Day<select value={day} onChange={e=>{setDay(Number(e.target.value));setAdded('');}}>{selected?.days.map((d,i)=><option key={i} value={i}>Day {i+1} · {d.title || 'Untitled day'}</option>)}</select></label></div><button className="button dark" disabled={!selected || !selected.days[day]} onClick={()=>{onAdd(tripId,day,place.id);setAdded(`Added to day ${day+1} of ${selected?.name || 'your trip'}.`);}}>Add to itinerary <ArrowRight size={16}/></button><p className="detail-status" role="status">{added || 'Choose a trip and day. Changes are saved to that trip.'}</p></>:<><p>Create or open a trip first, then come back to add this place.</p><button className="text-link" onClick={onPlan}>Start planning <ArrowRight size={15}/></button></>}</div>
  {related.length>0&&<div className="detail-related"><div className="eyebrow terracotta">MORE TO DISCOVER</div><h3>You might also like</h3><div>{related.map(p=><button key={p.id} onClick={()=>onSelect(p.id)}><span>{p.name}</span><ArrowRight size={16}/></button>)}</div></div>}</div>
 </dialog>;
}
