import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ChatPageSkeleton = () => {
  return (
    <div className="relative flex flex-col w-full h-full items-center justify-center gap-4">
      <Card className="h-full w-full max-w-full bg-dark border-none rounded-none">
        <CardHeader className="border-b border-peach">
          <Skeleton className="bg-dark-muted h-4 w-2/3" />
          <Skeleton className="bg-dark-muted h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="bg-dark-muted aspect-video w-full" />
        </CardContent>

        {/* Sending form */}
        <CardFooter className="flex-col gap-2 bg-dark border-peach">
          <Skeleton className="bg-dark-muted h-4 w-1/2" />
        </CardFooter>
      </Card>
    </div>
  );
};
export default ChatPageSkeleton;
