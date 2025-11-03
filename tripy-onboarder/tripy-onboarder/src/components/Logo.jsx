'use client';

const Logo = () => {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
        <div className="w-6 h-6 bg-background rounded" />
      </div>
      <h1 className="text-2xl font-bold text-foreground">Tripy</h1>
    </div>
  );
};

export default Logo;

