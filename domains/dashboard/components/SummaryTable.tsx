"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DayItem } from "../report.types";



type Props = {
  data: DayItem[]
}

export default function SummaryTable ({ data }: Props) {
    return (
        <div className="flex-1 rounded-md border border-border surface-1 max-w-4xl w-full self-end">
            <Table>
                <TableHeader>
                    <TableRow className="border-border">
                    <TableHead>Start</TableHead>
                    <TableHead>End</TableHead>
                    <TableHead>Min</TableHead>
                    <TableHead className="text-right">USD</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length > 0 ? (
                    data.map((call, index) => (
                        <TableRow key={index}>
                        <TableCell>{call.start}</TableCell>
                        <TableCell>{call.end}</TableCell>
                        <TableCell>{call.mins}</TableCell>
                        <TableCell className="text-right font-mono">
                            {call.usd.toFixed(2)}
                        </TableCell>
                        </TableRow>
                    ))
                    ) : (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                        No calls recorded for today.
                        </TableCell>
                    </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}