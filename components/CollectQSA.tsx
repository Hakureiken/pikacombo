export default function CollectQSA(querySelector: any, card: any, place: any): any {
    let queryFinal = (card.querySelectorAll(querySelector)[place] as HTMLElement)?.textContent
    return queryFinal;
}