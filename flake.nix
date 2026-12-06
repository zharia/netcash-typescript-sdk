{
  description = "Netcash TypeScript SDK development environment";
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-25.11";
  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = nixpkgs.lib.genAttrs systems;
    in {
      devShells = forAllSystems (system:
        let pkgs = import nixpkgs { inherit system; };
        in {
          default = pkgs.mkShell {
            packages = with pkgs; [ nodejs_24 pnpm_10 git ];
            shellHook = ''
              echo "Netcash TypeScript SDK"
              echo "Use Node from .nvmrc and pnpm from package.json."
            '';
          };
        });
    };
}
