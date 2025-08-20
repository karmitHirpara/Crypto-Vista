import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { useNavigate } from "react-router-dom";

const AssetTable = ({ coin, category }) => {
  const navigate = useNavigate();


  return (
    <div className="p-6 shadow-lg rounded-lg text-white">
      <Table className="w-full text-sm border-separate border-spacing-y-4">
        <ScrollArea className={`${category === "all" ? "h-[71.5vh]" : "h-[82vh]"}`}>
          <TableHeader>
            <TableRow className="bg-gray-800 rounded-md">
              <TableHead className="w-[120px] text-left px-4 py-2 text-center sticky top-0 bg-gray-800 z-10">
                Coin
              </TableHead>
              <TableHead className="text-left px-4 py-2 sticky text-center top-0 bg-gray-800 z-10">
                Id
              </TableHead>
              {category != 'topGainers' && <TableHead className="text-left px-4 py-2 text-center sticky top-0 bg-gray-800 z-10">
                Volume
              </TableHead>}
              <TableHead className="text-left px-4 py-2 text-center sticky top-0 bg-gray-800 z-10">
                Market Cap
              </TableHead>
              {category != 'topGainers'&& <TableHead className="text-left text-center px-4 py-2 sticky top-0 bg-gray-800 z-10">
                24H
              </TableHead>}
              <TableHead className="text-right px-4 py-2 sticky top-0 bg-gray-800 z-10">
                Price
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coin.map((item, index) => (
              <TableRow
                key={item.id}
                className="transition-transform duration-200 shadow-sm rounded-md"
              >
                <TableCell className="font-medium flex items-center gap-4 px-4 py-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage
                      onClick={() => navigate(`/market/${item.id}`)}
                      src={item.image}
                      className="rounded-full"
                    />
                  </Avatar>
                  <span
                    onClick={() => navigate(`/market/${item.id}`)}
                    className="cursor-default font-bold"
                  >
                    {item.name}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3">{item.id}</TableCell>
                {category != 'topGainers' && <TableCell className="px-4 py-3">{item.total_volume}</TableCell>}
                <TableCell className="px-4 py-3">{item.market_cap}</TableCell>
                {category != 'topGainers' && <TableCell className="px-4 py-3">
                  {item.price_change_percentage_24h}
                </TableCell>}
                <TableCell className="text-right px-4 py-3">
                  ${item.current_price}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </ScrollArea>
      </Table>
    </div>
  );
};

export default AssetTable;
