import React, { useEffect, useState } from 'react'
import sushiData from 'quest-switchswap-sushi-data'
import { t } from '@lingui/macro'
import { useLingui } from '@lingui/react'
import {useTotalTabooSupply} from '../../data/TotalSupplyTaboo'
import {useTotalXTabooSupply} from '../../data/TotalSupplyXTaboo'
import { useSushiBarContract, useSushiContract } from '../../hooks/useContract'

export default function APRCard() {

    const { i18n } = useLingui()
    const [Apr, setApr] = useState<any>()
    const tabooSupply= useTotalTabooSupply();
    const xTabooSupply= useTotalXTabooSupply()
    let _tabooSupply:any;
    if(tabooSupply){
        console.log("ts",tabooSupply)
        _tabooSupply= tabooSupply._hex;
    }

    let _xTabooSupply:any;
    if(xTabooSupply){
        console.log("xts",xTabooSupply)
        _xTabooSupply= xTabooSupply._hex;
    }

    console.log("ratio", _tabooSupply/_xTabooSupply);
    
    // const tabooSupply= parseInt(useTotalTabooSupply()._hex);

    // console.log("xTaboo", parseInt(useTotalXTabooSupply()._hex))
    // const xTabooSupply=parseInt(useTotalXTabooSupply()._hex)



    useEffect(() => {
        const fetchData = async () => {
            const results = await Promise.all([
                sushiData.bar.info(),
                sushiData.exchange.dayData(),
                sushiData.sushi.priceUSD()
            ])
            const APR =
                (((results[1][1].volumeUSD * 0.05) / _xTabooSupply) * 365) / ((_tabooSupply/_xTabooSupply) * results[2])
                // totalSupply for xTaboo

            setApr(APR)
        }
        fetchData()
    }, [])
    return (
        <div className="flex w-full justify-between items-center max-w-xl h-24 p-4 md:pl-5 md:pr-7 rounded bg-light-yellow bg-opacity-40">
            <div className="flex flex-col">
                <div className="flex flex-nowrap justify-center items-center mb-4 md:mb-2">
                    <p className="whitespace-nowrap text-caption2 md:text-lg md:leading-5 font-bold text-high-emphesis">
                        {i18n._(t`Staking APR`)}{' '}
                    </p>
                    {/* <img className="cursor-pointer ml-3" src={MoreInfoSymbol} alt={'more info'} /> */}
                </div>
                <div className="flex">
                    <a
                        href={``}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={`
                        py-1 px-4 md:py-1.5 md:px-7 rounded
                        text-xs md:text-sm font-medium md:font-bold text-dark-900
                        bg-light-yellow hover:bg-opacity-90`}
                    >
                        {i18n._(t`View Stats`)}
                    </a>
                </div>
            </div>
            <div className="flex flex-col">
                <p className="text-right text-high-emphesis font-bold text-lg md:text-h4 mb-1">
                    {`${Apr ? Apr.toFixed(2) + '%' : i18n._(t`Loading...`)}`}
                </p>
                <p className="text-right text-primary w-32 md:w-64 text-caption2 md:text-base">
                    {i18n._(t`Yesterday's APR`)}
                </p>
            </div>
        </div>
    )
}
