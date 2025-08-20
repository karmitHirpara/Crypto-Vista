import { Button } from '@/components/ui/button';
import { fetchMarketChart } from '@/redux/Coin/Action';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useDispatch, useSelector } from 'react-redux';

const timeSeries = [
    // {
    //     keyword: 'DIGITAL_CURRENCY_DAILY',
    //     key: 'Time Series (Daily)',
    //     label: '1 Day',
    //     value: 1,
    // },
    {
        keyword: 'DIGITAL_CURRENCY_WEEKLY',
        key: 'Time Series',
        label: '1 Week',
        value: 7,
    },
    {
        keyword: 'DIGITAL_CURRENCY_YEARLY',
        key: 'Time Series',
        label: '1 Year',
        value: 365,
    },
];

const StockChart = ({coinId}) => {
    const [activeLabel, setActiveLabel] = useState(timeSeries[0]);
    const dispatch = useDispatch();
    const {coin} = useSelector(store=>store);


    useEffect(()=>{
        dispatch(fetchMarketChart({coinId, days:activeLabel.value, jwt:localStorage.getItem("jwt")}))
    },[dispatch, coinId, activeLabel])

    const handleActiveLabel = (label) => {
        setActiveLabel(label);
    };

    const series = [
        {
            data:coin.marketChart.data,
        }
    ]

    const options = {
        chart: {
            id: 'area-datetime',
            type: 'area',
            height: 350,
            zoom: {
                type: 'x',
                enabled: true,
                autoScaleYaxis: true,
            },
            toolbar: {
                autoSelected: 'zoom',
            },
        },
        dataLabels: {
            enabled: false,
        },
        xaxis: {
            type: 'datetime',
            tickAmount: 6,
            labels: {
                datetimeFormatter: { year: 'yyyy', month: "MMM 'yy" },
            },
        },
        yaxis: {
            labels: {
                formatter: (value) => `$${value.toFixed(2)}`,
            },
        },
        markers: {
            size: 0,
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.9,
                opacityTo: 0.9,
                stops: [0, 100],
            },
        },
        tooltip: {
            theme: 'dark',
            x: {
                format: 'dd MMM yyyy',
            },
        },
        grid: {
            borderColor: '#47535E',
            strokeDashArray: 4,
        },
        colors: ['#758AA2'],
    };

    return (
        <div>
            <div className="space-x-3 space-y-5">
                {timeSeries.map((item) => (
                    <Button
                        onClick={() => handleActiveLabel(item)}
                        variant={activeLabel === item.label ? ' ' : 'outline'}
                        key={item.label}
                    >
                        {item.label}
                    </Button>
                ))}
            </div>
            <div id="chart-timelines">
                <ReactApexChart
                    options={options}
                    series={series}
                    width="100%"
                    height={450}
                    type="area"
                />
            </div>
        </div>
    );
};

export default StockChart;
