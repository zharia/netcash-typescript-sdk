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
            packages = with pkgs; [ nodejs_24 git ];
            shellHook = ''
              export COREPACK_ENABLE_PROJECT_SPEC=1
              echo "Netcash TypeScript SDK"
              echo "Node is supplied by nixpkgs; Corepack selects pnpm@10.12.1 from package.json."
              echo "Run: corepack pnpm install --frozen-lockfile"
            '';
          };
        });
    };
}
