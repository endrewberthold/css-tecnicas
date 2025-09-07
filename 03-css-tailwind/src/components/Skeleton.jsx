export default function Skeleton() {
    return (
        <div className="card p-4 min-h-[320px] flex flex-col gap-3">
            <div role="status" aria-busy="true" className="w-full aspect-square rounded-[8px] bg-[var(--card-border)] animate-pulse"></div>
            <div className="flex flex-col gap-2 mt-2">
                <div className="h-3 w-1/2 rounded-md bg-[var(--card-border)] animate-pulse"></div>
                <div className="h-3 w-3/4 rounded-md bg-[var(--card-border)] animate-pulse"></div>
                <div className="h-3 w-1/3 rounded-md bg-[var(--card-border)] animate-pulse"></div>
            </div>
        </div>
    );
}
