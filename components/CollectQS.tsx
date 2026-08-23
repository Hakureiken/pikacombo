export default function CollectQS(querySelector: any, card: any,): any {
    let queryFinal = (card.querySelector(querySelector) as HTMLElement)?.textContent
    return queryFinal;
}