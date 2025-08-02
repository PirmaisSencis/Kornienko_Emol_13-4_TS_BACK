import { get } from 'http';
import bandsJSON from './bandsDiff.json'
type MusicBand = {
  name: string;
  genre: string;
  originCountry: string;
  foundedYear: number;
  isStillActive: boolean;
  trackCount: number;
  albumCount: number;
  members: BandMember[];
  albums: Album[];
};
type BandMember = {
  name: string;
  instrument: string;
  birthYear: number;
  joinedYear: number;
  leftYear?: number;
};

type Album = {
  title: string,
  releaseYear: number;
  tracks: Track[];
};

type Track = {
  title: string;
  durationInSeconds: number;
  releaseYear:number;
};

function stringValidation(element: any):boolean{
return typeof element === 'string' && element.trim() !== ''}

function numberValidation(element:any):boolean{
return typeof element === 'number' && element > 0}

function booleanValidation(element:any):boolean{
return typeof element === 'boolean'}

function arrayValidation(element:any):boolean{
  return Array.isArray(element)
}

function memberValidation(member: BandMember):boolean{
if(!member){
  return false
}
else if(!stringValidation(member.name)){
  return false
}
else if(!stringValidation(member.instrument)){
  return false
}
else if(!numberValidation(member.birthYear)){
  return false
}
else if(!numberValidation(member.joinedYear)){
  return false
}
else if(member.leftYear !== undefined && !numberValidation(member.leftYear)){
  return false
}
return true
}

function trackValidation(track: Track):boolean{
if(!track){
  return false
}
else if(!stringValidation(track.title)){
  return false
}
else if(!numberValidation(track.durationInSeconds)){
  return false
}
else if(!numberValidation(track.releaseYear)){
  return false
}
return true
}

function albumValidation(album: Album):boolean{
if(!album){
  return false
}
else if(!stringValidation(album.title)){
  return false
}
else if(!numberValidation(album.releaseYear)){
  return false
}
else if(!arrayValidation(album.tracks)){
  return false
}
for (const track of album.tracks){
  if(!trackValidation(track)) {
    return false
  }
}
return true
}

function bandValidation(band: MusicBand):boolean{
if(!band){
  return false
}
else if(!stringValidation(band.name)){
  return false
}
else if(!stringValidation(band.genre)){
  return false
}
else if(!stringValidation(band.originCountry)){
  return false
}
else if(!numberValidation(band.foundedYear)){
  return false
}
else if(!booleanValidation(band.isStillActive)){
  return false
}
else if(!numberValidation(band.trackCount)){
  return false
}
else if(!numberValidation(band.albumCount)){
  return false
}
else if(!arrayValidation(band.members)){
  return false
}
for(const member of band.members){
  if(!memberValidation(member)){
    return false
  }
}
if(!arrayValidation(band.albums)){
  return false
}
for(const album of band.albums){
  if(!albumValidation(album)){
    return false
  }
}
return true
}
let bands:MusicBand[] = (bandsJSON as MusicBand[]).filter(bandValidation)
let tracks:Track[] = bands.flatMap(bands => bands.albums).flatMap(albums => albums.tracks)
let members:BandMember[] = bands.flatMap(band => band.members)
// //#1
console.log(bands.reduce((initial,accumulator) => initial + accumulator.albumCount, 0))
// //#2
let tracksInfo = bands.forEach((band) => {
  band.albums.forEach((album) => {
    album.tracks.filter(track => track.durationInSeconds > 250).forEach((track) => {
      console.log(`${band.name} - ${track.title} - ${Math.trunc(track.durationInSeconds / 60)}M - ${track.durationInSeconds % 60}S`)
    })
  })
})
// //#3
console.log(Object.fromEntries(bands.map(band => {
  return [band.name, band.originCountry]
})))
// //#4
console.log(members.length)
// //#5
let guitarUsers = members.filter(member => member.instrument === "Guitar")
console.log(guitarUsers.sort((a:BandMember, b:BandMember):number => {
  return b.birthYear - a.birthYear
}))
// // class #1
class Car {
  brand:string;
  year:number;
  private mileage:number;
  private gasolinCapacity:number;
  private fuelConsumption:number;
  constructor(brand:string,year:number,fuelConsumption:number){
    this.brand = brand,
    this.year = year,
    this.fuelConsumption = fuelConsumption
  }
  drive(km:number):number {
    return km * this.fuelConsumption / 100
  }
  getMileage():number {
    return this.mileage
  }
  getGasolinCapacity():number {
    return this.gasolinCapacity
  }
  setGasolinCapacity(gasolinCapacity):number {
    return this.gasolinCapacity = gasolinCapacity
  }
}
// //#2
class Comment {
  author:string;
  commentType:string;
  rating:number;
  commentText:string;
  advantages:string;
  date:string;
  likes:number;
  dislikes:number;
  options:string;
  replies:string[]
  constructor(
    author:string,
    commentType:string,
    rating:number,
    commentText:string,
    advantages:string,
    date:string,
    likes:number,
    dislikes:number,
    options:string,
    replies:string[]
  ){
    this.author = author,
    this.commentType = commentType,
    this.rating = rating,
    this.commentText = commentText,
    this.advantages = advantages,
    this.date = date,
    this.likes = likes,
    this.dislikes = dislikes,
    this.options = options,
    this.replies = replies
  }
}