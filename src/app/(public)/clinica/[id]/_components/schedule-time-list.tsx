"use client"
import { Button } from "@/components/ui/button";
import { TimeSlot } from "./schedule-content";
import { cn } from "@/lib/utils";
import { isToday, isSlotInThePast, isSlotSequenceAvailable } from "./schedule-utils";

interface ScheduleTimeListProps {
    selectedDate: Date;
    selectedTime: string;
    blockedTimes: string[];
    availableTimeSlots: TimeSlot[];
    clinicTimes: string[];
    requiredSlots: number;
    onSelectedTime: (time:string) => void;
}

export function ScheduleTimeList({
    selectedDate,
    selectedTime,
    blockedTimes,
    availableTimeSlots,
    clinicTimes,
    requiredSlots,
    onSelectedTime,
}: ScheduleTimeListProps) {

    const dateIsToday = isToday(selectedDate)

    return(
        <div className="grid grid-cols-3 gap-2 md:grid-cols-5">
            {availableTimeSlots.map((slot) => {
                                     
                const sequenceOK = isSlotSequenceAvailable(
                    slot.time,
                    requiredSlots,
                    clinicTimes,
                    blockedTimes
                )

                const slotIsPast = dateIsToday && isSlotInThePast(slot.time)

                const slotEnabled = slot.available && sequenceOK && !slotIsPast

                return (                    
                    <Button
                        onClick={() => slotEnabled && onSelectedTime(slot.time)}
                        type="button"
                        variant="outline"
                        key={slot.time}
                        className={cn("h-10 select-none", 
                            selectedTime === slot.time && "border-2 border-emerald-500 text-primary ",
                            !slotEnabled && "opacity-50 cursor-not-allowed"
                        )}
                        disabled={!slotEnabled}
                    >
                        {slot.time}            
                    </Button>
                )
            })}
        </div>
    )
}