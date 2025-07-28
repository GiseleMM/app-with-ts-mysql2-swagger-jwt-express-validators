enum Dream_type{
    Lucido=1,
    Pesadilla,
    Abstracto,
    Feliz
}
export interface Dream{
    id?:number,
    user_id:number,
    title:string,
    content:string,
    dream_type?:Dream_type
    danger_level?:number,
}