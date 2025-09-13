import CountdownTimer from '../CountdownTimer';

export default function CountdownTimerExample() {
  const futureDate = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
  const expiredDate = new Date(Date.now() - 1000); // 1 second ago

  return (
    <div className="p-4 space-y-4">
      <div>
        <h3 className="text-sm font-medium mb-2">Active Timer (10 minutes)</h3>
        <CountdownTimer 
          expiresAt={futureDate} 
          onExpired={() => console.log('Timer expired!')} 
        />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Expired Timer</h3>
        <CountdownTimer 
          expiresAt={expiredDate} 
          onExpired={() => console.log('Timer was already expired!')} 
        />
      </div>
    </div>
  );
}